import crypto from 'node:crypto';
import { q } from './db.js';
import { parsePath, assertRead, wsAccess, AccessError } from './access.js';
import { filterRows } from './policy.js';

// Printable receipts and invoices with a link the business can send to its customer: café orders,
// shop till sales, gold invoices, repair receipts and dental treatment plans. The link carries a
// signature, so it opens only the one receipt it was made for, without signing in. Only what the
// customer should see is shown: never cost, profit or staff shares.

const COLS = new Set(['forders', 'rsales', 'gsales', 'jobs', 'plans']);
const secret = () => process.env.RECEIPT_SECRET || process.env.SESSION_SECRET || 'dev-receipts';
const sign = (payload) => crypto.createHmac('sha256', secret()).update('receipt:' + payload).digest('base64url').slice(0, 22);
const SAFE = /^[A-Za-z0-9_-]{1,64}$/;

export function receiptToken(wsId, col, id) {
  const payload = `${wsId}.${col}.${id}`;
  return `${payload}.${sign(payload)}`;
}
function openToken(t) {
  const parts = String(t || '').split('.');
  if (parts.length !== 4 || !parts.every((x) => SAFE.test(x)) || !COLS.has(parts[1])) return null;
  const [wsId, col, id, sig] = parts;
  const want = Buffer.from(sign(`${wsId}.${col}.${id}`));
  const got = Buffer.from(sig);
  if (want.length !== got.length || !crypto.timingSafeEqual(want, got)) return null;
  return { wsId, col, id };
}

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const n = (v) => Number(v) || 0;
const fa = (v) => n(v).toLocaleString('fa-IR');
const toman = (v) => `${fa(v)} تومان`;
const day = (iso) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(iso || ''))) return '';
  return new Date(iso + 'T12:00:00Z').toLocaleDateString('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', year: 'numeric' });
};
const faDigits = (s) => String(s ?? '').replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
const row = (label, value, strong) => (value === '' || value === undefined || value === null ? '' : `<tr${strong ? ' class="sum"' : ''}><th>${esc(label)}</th><td>${value}</td></tr>`);
const lines = (items, cols) => `<table class="lines"><thead><tr>${cols.map((c) => `<th>${c[0]}</th>`).join('')}</tr></thead><tbody>${items.map((i) => `<tr>${cols.map((c) => `<td>${c[1](i)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const KARAT = { 750: '۱۸ عیار', 585: '۱۴ عیار', 900: '۲۱ عیار', 916: '۲۲ عیار', 995: '۲۴ عیار' };

// Title, number line and body for each kind of receipt.
function body(col, d) {
  const when = [day(d.date), d.time ? faDigits(d.time) : ''].filter(Boolean).join(' · ');
  if (col === 'forders') {
    const items = Array.isArray(d.items) ? d.items : [];
    const total = items.reduce((a, i) => a + n(i.qty) * n(i.price), 0);
    return {
      title: 'رسید سفارش',
      sub: [when, d.kind ? esc(d.kind) : '', d.table ? 'میز ' + esc(faDigits(d.table)) : ''].filter(Boolean).join(' · '),
      html: lines(items, [['شرح', (i) => esc(i.name)], ['تعداد', (i) => fa(i.qty)], ['فی', (i) => fa(i.price)], ['مبلغ', (i) => fa(n(i.qty) * n(i.price))]])
        + `<table class="kv">${row('جمع کل', toman(total), true)}${row('پرداخت', d.paid ? esc(d.pay || 'پرداخت شد') : d.pay === 'نسیه' ? 'نسیه' : 'پرداخت نشده')}${row('مشتری', esc(d.customer || ''))}</table>`,
    };
  }
  if (col === 'rsales') {
    const items = Array.isArray(d.items) ? d.items : [];
    return {
      title: 'فاکتور فروش',
      sub: when,
      html: (items.length ? lines(items, [['کالا', (i) => esc(i.name)], ['تعداد', (i) => fa(i.qty)], ['فی', (i) => fa(i.price)], ['مبلغ', (i) => fa(n(i.qty) * n(i.price))]]) : '')
        + `<table class="kv">${row('جمع کل', toman(d.amount), true)}${row('روش پرداخت', esc(d.method || ''))}${row('مشتری', esc(d.customer || ''))}</table>`,
    };
  }
  if (col === 'gsales') {
    const buy = d.kind === 'خرید';
    const metal = n(d.amount) - n(d.wageAmt) - n(d.profitAmt) - n(d.taxAmt);
    return {
      title: buy ? 'رسید خرید طلا' : 'فاکتور فروش طلا',
      sub: when,
      html: `<table class="kv">${row('شرح', esc(d.name || (buy ? 'طلای کهنه' : '')))}${row('وزن', `${fa(d.weight)} گرم`)}${row('عیار', KARAT[n(d.karat)] || fa(d.karat))}${row('نرخ روز (هر گرم ۱۸ عیار)', toman(d.rate))}
        ${buy ? '' : `${row('ارزش طلا', toman(metal))}${n(d.wageAmt) ? row(`اجرت ساخت (${fa(d.wage)}٪)`, toman(d.wageAmt)) : ''}${n(d.profitAmt) ? row(`سود فروشنده (${fa(d.profit)}٪)`, toman(d.profitAmt)) : ''}${n(d.taxAmt) ? row(`مالیات بر ارزش افزوده (${fa(d.tax)}٪)`, toman(d.taxAmt)) : ''}`}
        ${row(buy ? 'مبلغ پرداختی به فروشنده' : 'مبلغ قابل پرداخت', toman(d.amount), true)}${row('روش پرداخت', esc(d.method || ''))}${row(buy ? 'فروشنده' : 'خریدار', esc(d.customer || ''))}</table>`,
    };
  }
  if (col === 'jobs') {
    const left = Math.max(0, n(d.price || d.estimate) - n(d.deposit));
    return {
      title: 'قبض پذیرش تعمیر',
      sub: [d.code ? 'شماره ' + esc(faDigits(d.code)) : '', day(d.date)].filter(Boolean).join(' · '),
      html: `<table class="kv">${row('مشتری', esc(d.customer || ''))}${row('تلفن', esc(faDigits(d.phone || '')))}${row('دستگاه', esc(d.device || ''))}${row('ایراد اعلام‌شده', esc(d.problem || ''))}${row('وضعیت', esc(d.status || ''))}${d.due ? row('تاریخ تحویل تقریبی', day(d.due)) : ''}
        ${n(d.price) ? row('هزینه تعمیر', toman(d.price)) : n(d.estimate) ? row('برآورد هزینه', toman(d.estimate)) : ''}${n(d.deposit) ? row('بیعانه دریافتی', toman(d.deposit)) : ''}${n(d.price) || n(d.estimate) ? row(d.paid ? 'تسویه' : 'مانده', d.paid ? 'تسویه شد' : toman(left), true) : ''}</table>
        <p class="note">لطفاً این قبض را هنگام تحویل دستگاه همراه داشته باشید.</p>`,
    };
  }
  // plans
  const items = Array.isArray(d.items) ? d.items : [];
  const pays = Array.isArray(d.payments) ? d.payments : [];
  const total = items.reduce((a, i) => a + n(i.price), 0) - n(d.discount);
  const paid = pays.reduce((a, p) => a + n(p.amount), 0);
  return {
    title: 'طرح درمان و صورت‌حساب',
    sub: day(d.date),
    html: `<table class="kv">${row('بیمار', esc(d.clientName || ''))}</table>`
      + lines(items, [['دندان', (i) => (i.tooth ? fa(i.tooth) : '—')], ['درمان', (i) => esc(i.service)], ['هزینه', (i) => fa(i.price)], ['', (i) => (i.done ? '✓' : '')]])
      + `<table class="kv">${n(d.discount) ? row('تخفیف', toman(d.discount)) : ''}${row('جمع کل', toman(total))}${row('پرداخت‌شده', toman(paid))}${row('مانده', toman(Math.max(0, total - paid)), true)}</table>`
      + (pays.length ? `<h3>پرداخت‌ها</h3>${lines(pays, [['تاریخ', (p) => day(p.date)], ['مبلغ', (p) => toman(p.amount)]])}` : ''),
  };
}

function page(ws, r, link) {
  const pg = ws.page || {};
  const contact = [pg.address, pg.phone ? faDigits(pg.phone) : ''].filter(Boolean).map(esc).join(' · ');
  return `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>${esc(r.title)} · ${esc(ws.name || '')}</title>
<style>
@font-face{font-family:"Vazirmatn";src:url("/fonts/Vazirmatn[wght].woff2") format("woff2");font-weight:100 900;font-display:swap}
*{box-sizing:border-box}body{margin:0;background:#f2f4f3;color:#17201c;font:15px/1.7 Vazirmatn,Tahoma,sans-serif}
main{max-width:560px;margin:16px auto;background:#fff;border-radius:14px;padding:22px 20px;box-shadow:0 1px 3px rgba(0,0,0,.08)}
header{border-bottom:2px solid #0e7c5a;padding-bottom:10px;margin-bottom:12px}h1{font-size:1.25rem;margin:0}h2{font-size:1.05rem;margin:6px 0 0;color:#0e7c5a}h3{font-size:.95rem;margin:14px 0 4px}
.muted,.sub{color:#5d6b65;font-size:.85rem}table{width:100%;border-collapse:collapse;margin:8px 0}
.lines th{background:#f2f4f3;font-weight:600;font-size:.85rem;text-align:start;padding:6px}.lines td{border-bottom:1px solid #e3e8e5;padding:6px;font-variant-numeric:tabular-nums}
.kv th{text-align:start;font-weight:500;color:#5d6b65;padding:5px 0;width:45%}.kv td{padding:5px 0}.kv tr.sum th,.kv tr.sum td{font-weight:800;color:#17201c;border-top:1px solid #cfd8d3;padding-top:8px;font-size:1.05rem}
.note{font-size:.85rem;color:#5d6b65}.bar{display:flex;gap:8px;max-width:560px;margin:0 auto 24px;padding:0 4px}
.bar button{flex:1;font:inherit;font-weight:700;border:0;border-radius:10px;padding:11px;cursor:pointer;background:#0e7c5a;color:#fff}.bar button.alt{background:#fff;color:#0e7c5a;border:1px solid #0e7c5a}
footer{margin-top:16px;font-size:.75rem;color:#8a9690;text-align:center}
@media print{body{background:#fff}main{box-shadow:none;margin:0;max-width:none;border-radius:0}.bar{display:none}}
</style></head><body>
<main><header><h1>${esc(ws.name || '')}</h1>${contact ? `<div class="muted">${contact}</div>` : ''}<h2>${esc(r.title)}</h2>${r.sub ? `<div class="sub">${r.sub}</div>` : ''}</header>
${r.html}
<footer>صادرشده با اسمارتو</footer></main>
<div class="bar"><button onclick="print()">چاپ</button><button class="alt" id="share">ارسال لینک</button></div>
<script>document.getElementById('share').onclick=async()=>{const u=${JSON.stringify(link)};try{if(navigator.share){await navigator.share({title:document.title,url:u});return}}catch(e){}try{await navigator.clipboard.writeText(u);document.getElementById('share').textContent='لینک کپی شد'}catch(e){prompt('لینک رسید',u)}};</script>
</body></html>`;
}
const gone = () => `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>رسید</title></head><body style="font-family:Vazirmatn,Tahoma,sans-serif;text-align:center;padding:40px">این رسید پیدا نشد یا دیگر در دسترس نیست.</body></html>`;

export function receiptRoutes(app) {
  // Makes the link for a receipt the signed-in person can see.
  app.post('/api/receipt', async (req) => {
    const p = parsePath(String(req.body?.path || ''), 'doc');
    if (!p.wsId || !COLS.has(p.col) || p.segs.length !== 4) throw new AccessError(400, 'bad_path');
    await assertRead({ user: req.user }, parsePath(p.segs.slice(0, 3).join('/'), 'col'));
    const r = await q('select data from docs where path=$1', [p.segs.join('/')]);
    if (!r.rows[0]) throw new AccessError(404, 'not_found');
    // Only for a record this person may see in the list too (staff see only some records).
    const seen = await filterRows(await wsAccess({ user: req.user }, p.wsId), p, [{ id: p.segs[3], data: r.rows[0].data }]);
    if (!seen.length) throw new AccessError(404, 'not_found');
    return { url: '/r/' + receiptToken(p.wsId, p.col, p.segs[3]) };
  });

  app.get('/r/:t', async (req, reply) => {
    reply.header('Cache-Control', 'no-store').header('X-Robots-Tag', 'noindex').type('text/html; charset=utf-8');
    const t = openToken(req.params.t);
    if (!t) return reply.code(404).send(gone());
    const [w, d] = await Promise.all([
      q(`select data from docs where path=$1`, [`workspaces/${t.wsId}`]),
      q(`select data from docs where path=$1`, [`workspaces/${t.wsId}/${t.col}/${t.id}`]),
    ]);
    const ws = w.rows[0]?.data;
    if (!ws || ws.deletedAt || !d.rows[0]) return reply.code(404).send(gone());
    const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
    const link = `${proto}://${req.headers.host}/r/${req.params.t}`;
    return reply.send(page(ws, body(t.col, d.rows[0].data), link));
  });
}
