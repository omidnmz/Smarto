import crypto from 'node:crypto';
import { q } from './db.js';
import { track } from './metrics.js';

// "Sign in to Gymet with your Modiret account". Gymet (https://gymet.modiret.ir, a separate app on
// another server) sends the person to /sso/gymet. Once they are signed in here, this hands the
// browser back to Gymet with a short signed note: who they are and whether the phone is proven.
// Gymet checks the signature with the same secret (GYMET_SSO_SECRET here, MODIRET_SSO_SECRET there),
// so the two servers never have to call each other.
const TTL = 2 * 60 * 1000;
const secret = () => String(process.env.GYMET_SSO_SECRET || '');
export const gymetUrl = () => String(process.env.GYMET_URL || 'https://gymet.modiret.ir/app/');

export function signToken(payload, key = secret()) {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', key).update(body).digest('base64url');
  return `${body}.${sig}`;
}

export function ssoRoutes(app) {
  // Short and plain: Gymet's own state value (checked by Gymet's page) is passed through as is.
  app.post('/api/sso/gymet', async (req, reply) => {
    if (!req.user) return reply.code(401).send({ error: 'login_required' });
    if (secret().length < 32) return reply.code(503).send({ error: 'sso_off' });
    const state = String(req.body?.state || '');
    if (!/^[\w-]{16,64}$/.test(state)) return reply.code(400).send({ error: 'bad_state' });
    const u = (await q('select id, phone, phone_verified from users where id=$1', [req.user.id])).rows[0];
    const now = Date.now();
    const token = signToken({
      aud: 'gymet', sub: u.id, phone: u.phone, pv: !!u.phone_verified, state,
      iat: now, exp: now + TTL, jti: crypto.randomBytes(12).toString('base64url'),
    });
    await track('sso_gymet', { uid: u.id });
    return { url: `${gymetUrl()}#sso=${token}`, phone: u.phone, verified: !!u.phone_verified };
  });

  app.get('/sso/gymet', (req, reply) => reply.header('Cache-Control', 'no-store').sendFile('sso.html'));
}
