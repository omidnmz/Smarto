import { AccessError } from './access.js';

// Cancellations, returns and big discounts need a manager («تأیید مدیر»). Staff (cashier, waiter,
// seller) ask by putting a request on the record (`req`); the owner, GM or manager approves it
// (cancels the order, or deletes the returned sale, which gives the stock back) or turns it down.
// The panel shows the requests to managers; the server makes sure nobody steps around them.

export const MANAGERS = ['owner', 'gm', 'manager'];
const ASK = { forders: ['cancel'], sorders: ['cancel', 'return'], rsales: ['return'], gsales: ['return'] };
const STOP = new Set(['لغو', 'مرجوعی']);
export const DISCOUNT_MAX = 10; // per cent a non-manager may give without a manager, unless the panel sets discountMax
const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : Number(v) || 0);
const isManager = (a) => a.owner || MANAGERS.includes(a.role);
const needs = () => { throw new AccessError(403, 'needs_approval'); };

// An order that is only registered and not paid has cost nothing yet, so staff still cancel it
// themselves, as before.
const freeCancel = (col, old) => col === 'forders' && old && old.status === 'ثبت‌شده' && !old.paid;

export function beforeWrite(p, op, data, a, old) {
  if (!ASK[p.col] || !data) return data;
  const mgr = isManager(a);
  if ('req' in data) {
    if (data.req === null) {
      // Turning a request down (a manager) or taking one's own back.
      if (!mgr && !(old?.req && old.req.by === a.personId)) throw new AccessError(403, 'permission_denied');
    } else {
      if (op === 'add' || !old) throw new AccessError(400, 'bad_data');
      const kind = String(data.req?.kind || '');
      if (!ASK[p.col].includes(kind) || STOP.has(old.status)) throw new AccessError(400, 'bad_data');
      data = { ...data, req: { kind, reason: String(data.req?.reason || '').slice(0, 200), by: a.personId || '', at: Date.now() } };
    }
  }
  if (!mgr && op !== 'add' && STOP.has(data.status) && data.status !== old?.status && !freeCancel(p.col, old)) needs();
  if (mgr && op !== 'add' && STOP.has(data.status) && old?.req) data = { ...data, req: null, approvedBy: a.personId || '' };
  return data;
}

// The discount on a shop sale: staff may give up to the panel's limit; more needs a manager.
export function checkDiscount(a, total, discount) {
  const d = Math.round(num(discount));
  if (!d) return 0;
  if (d < 0 || d > total) throw new AccessError(400, 'bad_data');
  const max = a.ws?.discountMax === undefined || a.ws?.discountMax === '' ? DISCOUNT_MAX : num(a.ws.discountMax);
  if (!isManager(a) && total > 0 && (d / total) * 100 > max + 1e-9) throw new AccessError(403, 'discount_limit');
  return d;
}
