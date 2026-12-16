import { q } from './db.js';
import { wsAccess, AccessError, WS_COLS } from './access.js';
import { xlsx } from './xlsx.js';

// The owner (or GM) downloads everything their business holds: an Excel file with one sheet per
// section, or the raw records as JSON. The data is theirs and must be easy to take away.

const COL_FA = {
  people: 'تیم', products: 'کالاها', sales: 'فروش', orders: 'سفارش کالا', payments: 'پرداخت‌ها', tasks: 'کارها',
  ideas: 'ایده‌ها', content: 'محتوا', costs: 'هزینه‌ها', salaries: 'حقوق', services: 'خدمات', clients: 'مشتریان',
  appointments: 'نوبت‌ها', sorders: 'سفارش‌های آنلاین', menu: 'منو', forders: 'سفارش‌ها', inventory: 'انبار',
  jobs: 'پذیرش تعمیر', parts: 'قطعات', rsales: 'فروش مغازه', ledger: 'نسیه', checks: 'چک‌ها', gsales: 'فاکتورهای طلا',
  listings: 'فایل‌های ملک', visits: 'بازدیدها', deals: 'قراردادها', plans: 'طرح‌های درمان', cars: 'ماشین‌ها',
  cdeals: 'فروش ماشین', purchases: 'خریدها', members: 'باشگاه مشتری', smslog: 'پیامک‌ها', units: 'واحدها',
  dues: 'شارژ', tickets: 'درخواست‌ها', notices: 'اطلاعیه‌ها',
};
const KEY_FA = {
  name: 'نام', title: 'عنوان', phone: 'تلفن', date: 'تاریخ', time: 'ساعت', amount: 'مبلغ', price: 'قیمت', qty: 'تعداد',
  status: 'وضعیت', paid: 'پرداخت‌شده', method: 'روش پرداخت', note: 'یادداشت', customer: 'مشتری', role: 'نقش',
  items: 'اقلام', stock: 'موجودی', createdAt: 'زمان ثبت', updatedAt: 'آخرین تغییر', discount: 'تخفیف',
  commission: 'کمیسیون', profit: 'سود', clientName: 'مشتری', serviceName: 'خدمت', category: 'دسته', due: 'موعد',
};
const TIME_KEYS = new Set(['createdAt', 'updatedAt', 'deletedAt', 'at', 'joinedAt']);

const tehran = (ms) => new Date(ms + 3.5 * 3600000).toISOString().slice(0, 16).replace('T', ' ');
function cell(k, v) {
  if (v === null || v === undefined) return '';
  if (typeof v === 'boolean') return v ? 'بله' : 'خیر';
  if (typeof v === 'number') return TIME_KEYS.has(k) && v > 1e12 ? tehran(v) : v;
  if (Array.isArray(v) && v.every((x) => x && typeof x === 'object' && 'name' in x)) {
    return v.map((x) => `${x.name}${x.qty > 1 ? ' ×' + x.qty : ''}${x.price ? ' (' + x.price + ')' : ''}`).join('، ');
  }
  if (typeof v === 'object') return JSON.stringify(v);
  return String(v);
}

async function load(wsId) {
  const r = await q(
    `select split_part(parent,'/',3) as col, id, data from docs where parent like $1 order by parent, updated_at`,
    [`workspaces/${wsId}/%`],
  );
  const out = {};
  for (const x of r.rows) if (WS_COLS.has(x.col)) (out[x.col] ||= []).push({ id: x.id, ...x.data });
  return out;
}

export function exportRoutes(app) {
  app.get('/api/export', async (req, reply) => {
    if (!req.user) throw new AccessError(401, 'login_required');
    const wsId = String(req.query.ws || '');
    const a = await wsAccess({ user: req.user }, wsId);
    if (!a.ws || !a.read) throw new AccessError(404, 'not_found');
    if (!(a.owner || a.role === 'gm') || a.ws.example) throw new AccessError(403, 'permission_denied');
    const cols = await load(wsId);
    const day = tehran(Date.now()).slice(0, 10);
    const base = `smarto-${wsId}-${day}`;
    const ws = { id: wsId, name: a.ws.name, type: a.ws.type, plan: a.ws.plan || 'basic', paidUntil: a.ws.paidUntil || null };
    reply.header('Cache-Control', 'no-store');
    if (req.query.format === 'json') {
      reply.header('Content-Type', 'application/json; charset=utf-8');
      reply.header('Content-Disposition', `attachment; filename="${base}.json"`);
      return JSON.stringify({ exportedAt: new Date().toISOString(), workspace: ws, collections: cols }, null, 1);
    }
    const sheets = [{
      name: 'کسب‌وکار',
      rows: [['نام', 'نوع', 'پلن', 'اعتبار تا', 'تاریخ خروجی'], [ws.name || '', ws.type || '', ws.plan, ws.paidUntil || '', day]],
    }];
    for (const [col, docs] of Object.entries(cols)) {
      const keys = ['id'];
      for (const d of docs) for (const k of Object.keys(d)) if (!keys.includes(k)) keys.push(k);
      sheets.push({
        name: COL_FA[col] || col,
        rows: [keys.map((k) => (k === 'id' ? 'شناسه' : KEY_FA[k] || k)), ...docs.map((d) => keys.map((k) => cell(k, d[k])))],
      });
    }
    reply.header('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    reply.header('Content-Disposition', `attachment; filename="${base}.xlsx"`);
    return reply.send(xlsx(sheets));
  });
}
