import { q } from './db.js';
import { AccessError } from './access.js';
import { checkDiscount } from './approvals.js';

// Sales of products (shop till, online-shop orders, gold invoices) are priced and taken out of stock
// here, on the server, so two tills selling the same item at once cannot overwrite each other's stock,
// and a changed price in the browser cannot change what a sale is worth. Running numbers (repair
// receipts, car and property codes, patient file numbers) are handed out here too, so they never repeat.

const SALES = new Set(['rsales', 'sorders', 'gsales']);
const CANCELLED = new Set(['لغو', 'مرجوعی']);
const MAX_ITEMS = 100;
const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : Number(v) || 0);
const r1000 = (x) => Math.round(x / 1000) * 1000;
const productPath = (wsId, pid) => `workspaces/${wsId}/products/${pid}`;

export async function migrateSales() {
  await q(`create table if not exists counters (ws_id text not null, name text not null, n bigint not null, primary key (ws_id, name))`);
}

// The same arithmetic as the gold invoice form: metal value at the day's rate for its karat,
// then the maker's wage, the shop's profit and tax on wage and profit, each rounded to 1,000.
export function goldAmounts(d) {
  const base = num(d.weight) * num(d.rate) * ((num(d.karat) || 750) / 750);
  const wageAmt = base * (num(d.wage) / 100), profitAmt = (base + wageAmt) * (num(d.profit) / 100), taxAmt = (wageAmt + profitAmt) * (num(d.tax) / 100);
  return { wageAmt: r1000(wageAmt), profitAmt: r1000(profitAmt), taxAmt: r1000(taxAmt), amount: r1000(base) + r1000(wageAmt) + r1000(profitAmt) + r1000(taxAmt) };
}

async function products(wsId, ids) {
  if (!ids.length) return {};
  const r = await q('select id, data from docs where parent=$1 and id = any($2)', [`workspaces/${wsId}/products`, ids]);
  return Object.fromEntries(r.rows.map((x) => [x.id, x.data]));
}

// Lines of a sale, priced from the product list. Unknown products are dropped.
async function priceLines(wsId, items, withCost) {
  const lines = (Array.isArray(items) ? items : []).slice(0, MAX_ITEMS)
    .map((i) => ({ pid: String(i?.pid || ''), qty: Math.floor(num(i?.qty)) }))
    .filter((i) => i.pid && i.qty >= 1 && i.qty <= 100000);
  const byId = await products(wsId, [...new Set(lines.map((i) => i.pid))]);
  return lines.filter((i) => byId[i.pid]).map((i) => {
    const p = byId[i.pid];
    return { pid: i.pid, name: String(p.name || ''), qty: i.qty, price: num(p.price), ...(withCost ? { cost: num(p.cost) } : {}) };
  });
}
const linesTotal = (items) => items.reduce((a, i) => a + i.qty * i.price, 0);
const takeOf = (items) => {
  const out = {};
  for (const i of items) out[i.pid] = (out[i.pid] || 0) + i.qty;
  return out;
};

// The next running number for a business, starting after the highest one already used.
export async function nextNumber(wsId, name, col, field, floor) {
  const r = await q(
    `insert into counters(ws_id, name, n)
       values ($1, $2, greatest($3::bigint, coalesce((select max((data->>$5)::bigint) from docs where parent=$4 and data->>$5 ~ '^[0-9]{1,15}$'), 0)) + 1)
     on conflict (ws_id, name) do update set n = counters.n + 1
     returning n`,
    [wsId, name, floor, `workspaces/${wsId}/${col}`, field],
  );
  return String(r.rows[0].n);
}
const NUMBERED = { jobs: ['code', 1000], cars: ['code', 100], listings: ['code', 100] };
const MED = new Set(['clinic', 'dental']);

// Runs before a doc in a workspace collection is stored; may change the data.
export async function beforeWrite(p, op, data, a) {
  if (!data) return data;
  if (op === 'add' && NUMBERED[p.col]) {
    const [field, floor] = NUMBERED[p.col];
    data = { ...data, [field]: await nextNumber(p.wsId, p.col, p.col, field, floor) };
  }
  if (op === 'add' && p.col === 'clients' && MED.has(a?.ws?.type)) {
    data = { ...data, fileNo: await nextNumber(p.wsId, 'fileNo', 'clients', 'fileNo', 1000) };
  }
  if (!SALES.has(p.col)) return data;
  // stockOut is the server's record of what a sale took from stock, and stockBack that it was given
  // back; clients never set them.
  const { stockOut, stockBack, ...rest } = data;
  data = rest;
  if (op !== 'add') {
    // What was sold and for how much is fixed once recorded; status, notes and tracking can change.
    if (p.col === 'gsales') {
      for (const k of ['amount', 'wageAmt', 'profitAmt', 'taxAmt', 'weight', 'rate', 'karat', 'pid', 'buyRate', 'buyWage', 'kind']) delete data[k];
    } else {
      delete data.items;
      delete data.amount;
      delete data.total;
      delete data.gross;
      delete data.discount;
    }
    return data;
  }
  if (p.col === 'rsales') {
    const items = await priceLines(p.wsId, data.items, true);
    const gross = items.length ? linesTotal(items) : Math.round(num(data.amount));
    if (!(gross > 0)) throw new AccessError(400, 'bad_data');
    // A discount beyond the panel's limit needs a manager (server/approvals.js).
    const discount = checkDiscount(a, gross, data.discount);
    const { discount: _d, gross: _g, ...rest } = data;
    return discount ? { ...rest, items, gross, discount, amount: gross - discount } : { ...rest, items, amount: gross };
  }
  if (p.col === 'sorders') {
    const items = await priceLines(p.wsId, data.items, false);
    if (!items.length) throw new AccessError(400, 'bad_data');
    return { ...data, items, fee: Math.max(0, Math.round(num(data.fee))) };
  }
  // gsales
  if (data.kind === 'خرید') {
    const amount = r1000(num(data.weight) * num(data.rate) * ((num(data.karat) || 750) / 750));
    if (!(amount > 0)) throw new AccessError(400, 'bad_data');
    return { ...data, amount };
  }
  const c = goldAmounts(data);
  if (!(num(data.weight) > 0) || !(c.amount > 0)) throw new AccessError(400, 'bad_data');
  data = { ...data, kind: 'فروش', ...c };
  delete data.buyRate;
  delete data.buyWage;
  if (data.pid) {
    const prod = (await products(p.wsId, [String(data.pid)]))[data.pid];
    if (!prod) data.pid = '';
    else if (num(prod.buyRate)) {
      data.buyRate = num(prod.buyRate);
      if (prod.buyWage !== undefined) data.buyWage = num(prod.buyWage);
    }
  }
  return data;
}

// Takes up to `qty` of a product off the shelf, never below zero, and says how much it took.
// Products without a stock number are not tracked.
async function take(wsId, pid, qty) {
  const r = await q(
    `with cur as (select path, (data->>'stock')::numeric as s from docs where path=$1 and jsonb_typeof(data->'stock')='number' for update)
     update docs d set data = jsonb_set(d.data, '{stock}', to_jsonb(greatest(0, cur.s - $2::numeric))), updated_at=$3
     from cur where d.path = cur.path returning cur.s`,
    [productPath(wsId, pid), qty, Date.now()],
  );
  return r.rows[0] ? Math.min(qty, Math.max(0, Number(r.rows[0].s))) : 0;
}
async function putBack(wsId, out) {
  for (const [pid, qty] of Object.entries(out || {})) {
    if (!(num(qty) > 0)) continue;
    await q(`update docs set data = jsonb_set(data, '{stock}', to_jsonb((data->>'stock')::numeric + $2::numeric)), updated_at=$3
             where path=$1 and jsonb_typeof(data->'stock')='number'`, [productPath(wsId, pid), num(qty), Date.now()]);
  }
}
const productsCol = (wsId) => `workspaces/${wsId}/products`;

async function takeFor(wsId, docPath, data) {
  const want = data.kind === 'فروش' || !data.kind ? (data.items ? takeOf(data.items) : data.pid ? { [data.pid]: 1 } : {}) : {};
  const out = {};
  for (const [pid, qty] of Object.entries(want)) {
    const t = await take(wsId, pid, qty);
    if (t > 0) out[pid] = t;
  }
  if (!Object.keys(out).length) return [];
  await q(`update docs set data = (data - 'stockBack') || jsonb_build_object('stockOut', $2::jsonb) where path=$1`, [docPath, JSON.stringify(out)]);
  return [productsCol(wsId)];
}

// Runs after a sale was added. Returns the collections it changed besides the doc's own.
export async function afterAdd(p, id, data) {
  if (!SALES.has(p.col)) return [];
  if (p.col === 'sorders' && CANCELLED.has(data.status)) return [];
  if (p.col === 'gsales' && data.kind === 'خرید') return [];
  return takeFor(p.wsId, `${p.segs.join('/')}/${id}`, data);
}

// Gives back what a sale took from stock, once.
async function giveBack(wsId, path) {
  const r = await q(`with o as (select path, data->'stockOut' as s from docs where path=$1 and data ? 'stockOut' for update)
    update docs d set data = (d.data - 'stockOut') || '{"stockBack":true}' from o where d.path=o.path returning o.s`, [path]);
  if (!r.rows[0]) return [];
  await putBack(wsId, r.rows[0].s);
  return [productsCol(wsId)];
}

// A cancelled or returned online order goes back on the shelf; reopening it takes the stock again.
export async function afterUpdate(p, data) {
  if (p.col !== 'sorders' || !data || typeof data.status !== 'string') return [];
  const path = p.segs.join('/');
  if (CANCELLED.has(data.status)) return giveBack(p.wsId, path);
  const cur = (await q('select data from docs where path=$1', [path])).rows[0]?.data;
  if (!cur || cur.stockOut || !cur.stockBack) return [];
  return takeFor(p.wsId, path, cur);
}

export async function afterRemove(p, old) {
  if (!SALES.has(p.col) || !old?.stockOut) return [];
  await putBack(p.wsId, old.stockOut);
  return [productsCol(p.wsId)];
}
