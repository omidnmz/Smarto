import { AccessError } from './access.js';
import { isPaid } from './costs.js';

// What the Pro and VIP plans add on top of the basic plan is locked here, on the server, and not
// only hidden in the panel. On the basic plan these fields are not stored and not sent:
// - recipes of menu items and services (cost control, «بهای تمام‌شده»),
// - the buying rate and maker's wage of gold items and invoices (real profit of a gold shop),
// - the panel settings those pages use (food-cost target, capital cost of cars, maker's wage),
// - the panel's own colour (brandColor; the logo is on every plan).
// Purchases (a whole collection) are closed in access.js, customer SMS in club.js, and online
// booking and ordering in public.js.
const PRO_FIELDS = {
  menu: ['recipe'],
  services: ['recipe'],
  products: ['buyRate', 'buyWage'],
  gsales: ['buyRate', 'buyWage'],
};
const PRO_WS_FIELDS = ['costTarget', 'capRate', 'goldMakerWage', 'brandColor'];
// Bookkeeping fields the panel adds to every write; they alone do not make a write worth keeping.
const META = new Set(['updatedAt', 'updatedBy', 'createdAt', 'by']);

const locked = (a, admin) => !admin && !isPaid(a?.ws);

// Takes Pro fields out of a write on the basic plan. A write that was only about them is refused
// with plan_required, so the panel can say why instead of showing «saved».
function strip(data, fields) {
  if (!data) return data;
  const hit = fields.filter((k) => k in data);
  if (!hit.length) return data;
  const out = { ...data };
  hit.forEach((k) => delete out[k]);
  if (!Object.keys(out).some((k) => !META.has(k))) throw new AccessError(403, 'plan_required');
  return out;
}

// Before a record in a business's collection is stored.
export function beforeWrite(p, data, a, admin) {
  const fields = PRO_FIELDS[p.col];
  return fields && locked(a, admin) ? strip(data, fields) : data;
}

// Before the business's own settings (workspaces/{id}) are changed.
export function beforeWsWrite(data, a, admin) {
  return locked(a, admin) ? strip(data, PRO_WS_FIELDS) : data;
}

// Records as read: on the basic plan the Pro fields of earlier (paid) months are not sent.
export function filterRead(p, rows, a, admin) {
  const fields = PRO_FIELDS[p.col];
  if (!fields || !locked(a, admin)) return rows;
  return rows.map((x) => {
    if (!fields.some((k) => k in x.data)) return x;
    const data = { ...x.data };
    fields.forEach((k) => delete data[k]);
    return { id: x.id, data };
  });
}
