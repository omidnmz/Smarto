import { AccessError } from './access.js';

// Checks the shape of a record in a business's collections before it is stored. The panel sends
// clean data; this stops a broken or hand-made request from storing text where money is counted,
// dates that sort wrongly, or records so deep or long that they slow every read of the collection.
// Only fields the panel uses for sums and sorting are checked; the rest is free-form.

// Fields that are always amounts or counts, in every kind of business.
const NUM = new Set([
  'amount', 'price', 'cost', 'total', 'stock', 'min', 'fee', 'deposit', 'rent', 'weight',
  'qty', 'unitCost', 'commission', 'agentShare', 'wageAmt', 'profitAmt', 'taxAmt',
]);
// Fields that hold a day, as YYYY-MM-DD (the panel's own format, which also sorts correctly).
const DAY = new Set(['date', 'due', 'endDate']);
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const MAX_NUM = 1e13; // well above any real amount in rials
const MAX_TEXT = 5000;
const MAX_LIST = 1000;
const MAX_DEPTH = 6;

const FA = '۰۱۲۳۴۵۶۷۸۹', AR = '٠١٢٣٤٥٦٧٨٩';
const digits = (s) => s.replace(/[۰-۹]/g, (d) => FA.indexOf(d)).replace(/[٠-٩]/g, (d) => AR.indexOf(d));

const bad = (field) => Object.assign(new AccessError(400, 'bad_data'), { info: { field } });

// A number, or a number typed as text ("۱۲۰٬۰۰۰"), becomes a number. Empty stays empty.
function toNumber(v, field) {
  if (v === '' || v === null) return v;
  if (typeof v === 'number') {
    if (!Number.isFinite(v) || Math.abs(v) > MAX_NUM) throw bad(field);
    return v;
  }
  if (typeof v === 'string') {
    const s = digits(v.trim()).replace(/[,٬،\s]/g, '').replace('٫', '.');
    if (s === '') return '';
    if (!/^-?\d+(\.\d+)?$/.test(s)) throw bad(field);
    const n = Number(s);
    if (Math.abs(n) > MAX_NUM) throw bad(field);
    return n;
  }
  throw bad(field);
}

function checkTree(v, field, depth) {
  if (depth > MAX_DEPTH) throw bad(field);
  if (typeof v === 'string') {
    if (v.length > MAX_TEXT) throw bad(field);
  } else if (typeof v === 'number') {
    if (!Number.isFinite(v)) throw bad(field);
  } else if (Array.isArray(v)) {
    if (v.length > MAX_LIST) throw bad(field);
    v.forEach((x) => checkTree(x, field, depth + 1));
  } else if (v && typeof v === 'object') {
    for (const [k, x] of Object.entries(v)) {
      if (k.length > 100) throw bad(field);
      checkTree(x, field, depth + 1);
    }
  }
}

// Returns the record with amounts as numbers; throws 400 bad_data (with the field) otherwise.
export function cleanRecord(data) {
  if (!data) return data;
  const out = { ...data };
  for (const [k, v] of Object.entries(out)) {
    if (NUM.has(k)) out[k] = toNumber(v, k);
    else if (DAY.has(k) && v !== '' && v !== null && v !== undefined && !(typeof v === 'string' && DAY_RE.test(v))) throw bad(k);
    checkTree(out[k], k, 1);
  }
  return out;
}
