import { q } from './db.js';
import { AccessError } from './access.js';

// Closing the till at the end of a day or a shift («بستن صندوق»). The cashier counts the cash in
// the drawer; the server works out what should be there from that day's paid sales, by payment
// method, and stores both and the difference. A closing is a record of what happened, so it is
// not edited later: a manager deletes a wrong one and the till is closed again.

export const CLOSERS = ['owner', 'gm', 'manager', 'cashier', 'seller'];
const TILL = new Set(['cafe', 'restaurant', 'retail', 'gold']);
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const CASH = 'نقد';
const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : Number(v) || 0);
const iso = (t) => new Date(t + 3.5 * 3600e3).toISOString().slice(0, 10); // Tehran day

// What came in on `day`, by payment method: { method: amount }, and how many sales.
export async function expectedFor(wsId, type, day) {
  const by = {};
  let count = 0;
  const add = (m, amt) => { const k = String(m || 'نامشخص'); by[k] = (by[k] || 0) + amt; };
  const rows = async (col) => (await q(`select data from docs where parent=$1 and data->>'date'=$2`, [`workspaces/${wsId}/${col}`, day])).rows.map((r) => r.data);
  if (type === 'cafe' || type === 'restaurant') {
    for (const o of await rows('forders')) {
      if (o.status === 'لغو' || !o.paid || o.pay === 'نسیه') continue;
      add(o.pay, (Array.isArray(o.items) ? o.items : []).reduce((a, i) => a + num(i?.qty) * num(i?.price), 0));
      count++;
    }
  } else if (type === 'retail') {
    for (const s of await rows('rsales')) { add(s.method, num(s.amount)); count++; }
  } else if (type === 'gold') {
    // Buying old gold from a customer pays money out of the till.
    for (const s of await rows('gsales')) { add(s.method, s.kind === 'خرید' ? -num(s.amount) : num(s.amount)); count++; }
  }
  return { by, count };
}

export async function beforeWrite(p, op, data, a) {
  if (p.col !== 'closings') return data;
  if (op !== 'add') throw new AccessError(403, 'permission_denied');
  if (!TILL.has(a.ws?.type)) throw new AccessError(400, 'bad_path');
  if (!(a.owner || CLOSERS.includes(a.role))) throw new AccessError(403, 'permission_denied');
  const now = Date.now();
  const day = typeof data.date === 'string' && DAY_RE.test(data.date) ? data.date : iso(now);
  // Today or yesterday (a shift that ends after midnight), never a made-up date.
  if (day !== iso(now) && day !== iso(now - 864e5)) throw new AccessError(400, 'bad_data');
  const counted = Math.round(num(data.counted));
  if (counted < 0) throw new AccessError(400, 'bad_data');
  const { by, count } = await expectedFor(p.wsId, a.ws.type, day);
  const cash = by[CASH] || 0;
  return {
    date: day,
    counted,
    expected: by,
    cash,
    diff: counted - cash,
    total: Object.values(by).reduce((x, y) => x + y, 0),
    count,
    note: String(data.note || '').slice(0, 300),
    by: a.personId || '',
    at: now,
  };
}
