import zlib from 'node:zlib';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import Fastify from 'fastify';
import { checkConfig } from './config.js';
import cookie from '@fastify/cookie';
import rateLimit from '@fastify/rate-limit';
import compress from '@fastify/compress';
import fstatic from '@fastify/static';
import { migrate } from './db.js';
import { startSmsWorker } from './smsqueue.js';
import { seedSamples } from './seed.js';
import { authRoutes, currentUser } from './auth.js';
import { AccessError } from './access.js';
import { adminRoutes } from './admin.js';
import { brandRoutes } from './brand.js';
import { metricsRoutes } from './metrics.js';
import { receiptRoutes } from './receipts.js';
import { clubRoutes } from './club.js';
import { inviteRoutes } from './invites.js';
import { exportRoutes } from './export.js';
import { powRoutes } from './pow.js';
import { ssoRoutes } from './sso.js';
import { publicRoutes, wsForHost } from './public.js';
import * as store from './store.js';
import { runRetention } from './retention.js';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const app = Fastify({ logger: { level: process.env.LOG_LEVEL || 'info' }, bodyLimit: 256 * 1024,
  // Liara puts one proxy in front of the app. Trusting only that hop means the client's address is
  // the one the proxy saw, not whatever a client writes into X-Forwarded-For (which would let it dodge
  // the per-address limits). Set TRUST_PROXY to the number of proxies if that changes.
  trustProxy: Number(process.env.TRUST_PROXY ?? 1) });

const cfg = checkConfig();
cfg.warnings.forEach((w) => app.log.warn(`config: ${w}`));
if (cfg.errors.length) {
  cfg.errors.forEach((e) => app.log.fatal(`config: ${e}`));
  process.exit(1);
}

// A request that says JSON but has no body (the panel's deletes did this) is read as having no
// body instead of being refused.
app.addContentTypeParser('application/json', { parseAs: 'string' }, (_req, body, done) => {
  if (body === '') return done(null, undefined);
  try { done(null, JSON.parse(body)); } catch (e) { e.statusCode = 400; done(e); }
});
await app.register(cookie);
// Collections and the panel script are large JSON and JS; gzip or brotli makes them several times smaller.
await app.register(compress, {
  global: true, threshold: 1024,
  // Quality 4 is several times faster than the default 11 and nearly as small for JSON.
  brotliOptions: { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 } },
});
await app.register(rateLimit, { global: true, max: 600, timeWindow: '1 minute' });
await app.register(fstatic, { root: path.join(root, 'public'), index: 'index.html' });
await app.register(fstatic, {
  root: path.join(root, 'node_modules/vazirmatn/fonts/webfonts'), prefix: '/fonts/', decorateReply: false,
  maxAge: '30d', immutable: true,
});

app.addHook('onSend', async (req, reply, payload) => {
  reply.header('X-Content-Type-Options', 'nosniff');
  reply.header('Referrer-Policy', 'same-origin');
  reply.header('X-Frame-Options', 'DENY');
  reply.header('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'");
  return payload;
});

app.decorateRequest('user', null);
app.addHook('preHandler', async (req, reply) => {
  if (!req.url.startsWith('/api/')) return;
  // Kavenegar's calls about incoming SMS carry a shared secret instead (server/club.js).
  if (req.url.startsWith('/api/sms/inbound')) return;
  // Writes must come from our own page: a custom header cannot be sent cross-site without CORS.
  if (req.method !== 'GET' && req.headers['x-smarto'] !== '1') return reply.code(403).send({ error: 'bad_origin' });
  req.user = await currentUser(req);
});

app.setErrorHandler((err, req, reply) => {
  if (err instanceof AccessError) return reply.code(err.status).send({ error: err.code, ...(err.info || {}) });
  if (err.statusCode && err.statusCode < 500) return reply.code(err.statusCode).send({ error: err.code || 'bad_request' });
  req.log.error(err);
  return reply.code(500).send({ error: 'server_error' });
});

authRoutes(app);
adminRoutes(app);
brandRoutes(app);
metricsRoutes(app);
receiptRoutes(app);
clubRoutes(app);
inviteRoutes(app);
exportRoutes(app);
powRoutes(app);
ssoRoutes(app);
publicRoutes(app);

// Private proposal pages, opened only by their link: /p/<key> serves proposals/<key>.html, kept out of public/ so nothing lists or links them.
const proposalDir = path.join(root, 'proposals');
app.get('/p/:key', async (req, reply) => {
  const key = String(req.params.key || '');
  if (!/^[a-z0-9-]{12,64}$/.test(key)) return reply.code(404).send('Not found');
  try {
    const html = await fs.promises.readFile(path.join(proposalDir, key + '.html'), 'utf8');
    return reply.header('X-Robots-Tag', 'noindex, nofollow').header('Cache-Control', 'no-store').type('text/html; charset=utf-8').send(html);
  } catch { return reply.code(404).send('Not found'); }
});

// Public business pages: /b/<slug>, or the root of a business's own domain (VIP).
app.get('/b/:key', (req, reply) => reply.sendFile('b.html'));
const hostCache = new Map();
app.addHook('onRequest', async (req, reply) => {
  if (req.method !== 'GET' || (req.url !== '/' && req.url !== '/index.html')) return;
  const host = String(req.headers.host || '').toLowerCase().split(':')[0];
  if (!host.includes('.') || /^[\d.]+$/.test(host) || host === process.env.APP_HOST) return;
  let hit = hostCache.get(host);
  if (!hit || Date.now() - hit.at > 60000) { hit = { at: Date.now(), id: await wsForHost(host) }; hostCache.set(host, hit); }
  if (hit.id) return reply.sendFile('b.html');
});
const ctxOf = (req) => ({ user: req.user });

app.get('/api/col', async (req) => {
  const path = String(req.query.path || '');
  if (req.query.since !== undefined) return store.listSince(ctxOf(req), path, req.query.since);
  return { docs: await store.list(ctxOf(req), path) };
});
// A new business and its first records, all or nothing.
app.post('/api/business', async (req) => store.createBusiness(ctxOf(req), req.body));
app.post('/api/col', async (req) => {
  const { id, data } = await store.addDoc(ctxOf(req), String(req.body?.path || ''), req.body?.data);
  // Running numbers the server handed out (receipt, car, property or file number).
  const code = data.code ?? data.fileNo;
  return code ? { id, code } : { id };
});
app.patch('/api/doc', async (req) => { await store.update(ctxOf(req), String(req.body?.path || ''), req.body?.data); return { ok: true }; });
app.put('/api/doc', async (req) => { await store.update(ctxOf(req), String(req.body?.path || ''), req.body?.data, { replace: true }); return { ok: true }; });
app.get('/api/history', async (req) => ({ items: await store.history(ctxOf(req), String(req.query.ws || ''), { before: req.query.before, col: req.query.col }) }));
app.post('/api/history/restore', async (req) => { await store.restore(ctxOf(req), String(req.body?.ws || ''), req.body?.id); return { ok: true }; });
app.delete('/api/doc', async (req) => { await store.remove(ctxOf(req), String(req.query.path || '')); return { ok: true }; });

// Live updates: the page keeps one stream open and refetches a collection when told it changed.
app.get('/api/stream', (req, reply) => {
  reply.hijack();
  const res = reply.raw;
  res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive', 'X-Accel-Buffering': 'no' });
  res.write('retry: 3000\n\n');
  const user = req.user;
  const onChange = async (parent) => {
    if (await store.canHear({ user }, parent)) res.write(`data: ${JSON.stringify(parent)}\n\n`);
  };
  store.bus.on('change', onChange);
  const beat = setInterval(() => res.write(': ping\n\n'), 25000);
  req.raw.on('close', () => { clearInterval(beat); store.bus.off('change', onChange); });
});

app.get('/healthz', async () => ({ ok: true }));
app.setNotFoundHandler((req, reply) => {
  if (req.url.startsWith('/api/')) return reply.code(404).send({ error: 'not_found' });
  return reply.sendFile('index.html');
});

await migrate(app.log);
if (process.env.SEED_SAMPLES !== 'false') {
  // Samples are reloaded on every start so their dates stay current; only the admin can change them anyway.
  const added = await seedSamples({ reset: true, log: app.log });
  if (added.length) app.log.info(`samples loaded: ${added.join(', ')}`);
}
await store.pruneTombstones();
setInterval(() => store.pruneTombstones().catch((e) => app.log.error(e)), 6 * 3600000).unref();
// Erases what is past its keeping time (server/retention.js), now and every 6 hours.
const retention = () => runRetention().then((r) => r && app.log.info({ retention: r }, 'retention run')).catch((e) => app.log.error(e));
retention();
setInterval(retention, 6 * 3600000).unref();
startSmsWorker({ log: app.log, onChange: (parent) => store.bus.emit('change', parent) });
const port = Number(process.env.PORT || 3000);
await app.listen({ port, host: '0.0.0.0' });
