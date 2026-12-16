import { q, pool } from './db.js';
import { wsAccess, AccessError } from './access.js';
import { isPaid } from './costs.js';
import { assertActive } from './subscription.js';
import { newId, normalizePhone } from './ids.js';
import { bus } from './store.js';
import { enqueue, kick } from './smsqueue.js';

// SMS to a business's own customers (customer club, Pro/VIP). Each panel has a monthly allowance;
// every send is logged in its smslog. Without KAVENEGAR_API_KEY and KAVENEGAR_SENDER nothing leaves
// the server: the send is logged as a test.
export const SMS_QUOTA = { pro: 300, vip: 1000 };
const MAX_TO = 500;
const MAX_TEXT = 500;
const monthKey = () => new Date().toISOString().slice(0, 7);
const configured = () => !!(process.env.KAVENEGAR_API_KEY && process.env.KAVENEGAR_SENDER);

export async function smsUsed(wsId) {
  const r = await q(`select coalesce(sum((data->>'count')::int),0) as n from docs where parent=$1 and data->>'month'=$2 and data->>'status'<>'خطا'`,
    [`workspaces/${wsId}/smslog`, monthKey()]);
  return Number(r.rows[0].n);
}
export const quotaOf = (ws) => Number(ws.smsQuota) || SMS_QUOTA[ws.plan] || 0;

export function clubRoutes(app) {
  app.get('/api/sms/status', async (req) => {
    const wsId = String(req.query.ws || '');
    const a = await wsAccess({ user: req.user }, wsId);
    if (!a.read) throw new AccessError(403, 'permission_denied');
    return { quota: isPaid(a.ws) ? quotaOf(a.ws) : 0, used: await smsUsed(wsId), live: configured() };
  });

  app.post('/api/sms', async (req) => {
    if (!req.user) throw new AccessError(401, 'login_required');
    const wsId = String(req.body?.ws || '');
    const ctx = { user: req.user };
    const a = await wsAccess(ctx, wsId);
    if (!a.ws) throw new AccessError(404, 'not_found');
    if (!a.write || !['owner', 'gm', 'manager'].includes(a.role)) throw new AccessError(403, 'permission_denied');
    if (!isPaid(a.ws)) throw new AccessError(403, 'plan_required');
    assertActive(a.ws);
    const kind = req.body?.kind === 'promo' ? 'promo' : 'service';
    let text = String(req.body?.text || '').trim();
    if (!text || text.length > MAX_TEXT) throw new AccessError(400, 'bad_text');
    const seen = new Set();
    const to = (Array.isArray(req.body?.to) ? req.body.to : []).map((x) => ({ phone: normalizePhone(x?.phone), name: String(x?.name || '').slice(0, 60) }))
      .filter((x) => x.phone && /^09\d{9}$/.test(x.phone) && !seen.has(x.phone) && seen.add(x.phone)).slice(0, MAX_TO);
    if (!to.length) throw new AccessError(400, 'no_recipients');
    const left = quotaOf(a.ws) - await smsUsed(wsId);
    if (to.length > left) throw new AccessError(402, 'quota');
    // Advertising messages must carry the opt-out keyword by law.
    if (kind === 'promo' && !/لغو\s*(11|۱۱)/.test(text)) text += '\nلغو۱۱';
    const personal = text.includes('{نام}');
    // Live sends go to the queue (server/smsqueue.js) and get their final status there.
    const status = configured() ? 'در صف' : 'آزمایشی';
    const id = newId();
    const parent = `workspaces/${wsId}/smslog`;
    const data = {
      date: new Date().toISOString().slice(0, 10), month: monthKey(), kind, text, count: to.length, status, error: '',
      to: to.slice(0, 200).map((r) => r.phone), segment: String(req.body?.segment || '').slice(0, 60), by: req.user.id, createdAt: Date.now(),
    };
    const items = !configured() ? [] : personal
      ? to.map((r) => ({ to: [r.phone], text: text.replaceAll('{نام}', r.name || 'دوست عزیز') }))
      : Array.from({ length: Math.ceil(to.length / 200) }, (_, i) => ({ to: to.slice(i * 200, i * 200 + 200).map((r) => r.phone), text }));
    // The log record and its messages are stored together, so neither is left without the other.
    const c = await pool.connect();
    try {
      await c.query('begin');
      await c.query('insert into docs(path,parent,id,data,updated_at) values($1,$2,$3,$4,$5)', [`${parent}/${id}`, parent, id, data, Date.now()]);
      await enqueue(`${parent}/${id}`, items, c);
      await c.query('commit');
    } catch (e) {
      await c.query('rollback').catch(() => {});
      throw e;
    } finally {
      c.release();
    }
    if (items.length) kick();
    bus.emit('change', parent);
    return { ok: true, status, count: to.length };
  });
}
