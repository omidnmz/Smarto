import { q } from './db.js';
import { PRO_COLS, isPaid } from './costs.js';
import { assertActive, isExpired, TRIAL_DAYS } from './subscription.js';
import { cleanPage } from './public.js';
import { cleanBrand } from './brand.js';

// Collections a workspace may hold (union of every business template).
export const WS_COLS = new Set([
  'people', 'products', 'sales', 'orders', 'payments', 'tasks', 'ideas', 'content', 'costs', 'salaries',
  'services', 'clients', 'appointments', 'sorders', 'menu', 'forders', 'inventory', 'jobs', 'parts',
  'rsales', 'ledger', 'checks', 'gsales', 'listings', 'visits', 'deals', 'plans', 'cars', 'cdeals',
  'purchases', 'members', 'smslog', 'units', 'dues', 'tickets', 'notices', 'closings',
]);
const TOP = new Set(['workspaces', 'requests', 'jobtypes']);
const SEG = /^[A-Za-z0-9_\-.:]{1,100}$/;

// Collections only some roles may open; everyone else in the workspace is refused.
const ROLE_ONLY = {
  salaries: ['owner', 'gm'],
  costs: ['owner', 'gm', 'manager', 'board', 'accountant'],
  dues: ['owner', 'gm', 'board', 'accountant'],
  purchases: ['owner', 'gm', 'manager'],
  smslog: ['owner', 'gm', 'manager'],
  closings: ['owner', 'gm', 'manager', 'cashier', 'seller', 'accountant'],
};
const PEOPLE_EDITORS = ['owner', 'gm'];

const adminPhones = () => String(process.env.ADMIN_PHONES || process.env.ADMIN_PHONE || '')
  .split(',').map((s) => s.trim()).filter(Boolean);
export const isAdminPhone = (phone) => !!phone && adminPhones().includes(phone);
// The admin phone has admin powers only once its session passed the two-step check, when the
// account has turned that check on (adminOk is set by currentUser for the signed-in user).
export const isAdmin = (user) => !!user && isAdminPhone(user.phone) && user.adminOk !== false;

// Records what the platform admin did. Never fails the action it records.
export async function adminLog(user, action, target = '', detail = null) {
  try {
    await q('insert into admin_log(at,uid,action,target,detail) values($1,$2,$3,$4,$5)', [Date.now(), user?.id || '', action, String(target), detail]);
  } catch {}
}

export class AccessError extends Error {
  constructor(status, code) { super(code); this.status = status; this.code = code; }
}
const deny = () => { throw new AccessError(403, 'permission_denied'); };
const bad = (code = 'bad_path') => { throw new AccessError(400, code); };

// Parses and validates a path. kind is 'col' (odd segments) or 'doc' (even).
export function parsePath(path, kind) {
  if (typeof path !== 'string' || path.length > 400) bad();
  const s = path.split('/');
  if (!s.every((x) => SEG.test(x))) bad();
  if (kind === 'col' && s.length % 2 !== 1) bad();
  if (kind === 'doc' && s.length % 2 !== 0) bad();
  if (!TOP.has(s[0])) bad();
  if (s[0] !== 'workspaces' && s.length > 2) bad();
  if (s[0] === 'workspaces' && s.length > 4) bad();
  if (s.length >= 3 && !WS_COLS.has(s[2])) bad();
  return {
    segs: s,
    top: s[0],
    wsId: s[0] === 'workspaces' && s.length >= 2 ? s[1] : null,
    col: s.length >= 3 ? s[2] : null,
  };
}

async function loadWs(wsId) {
  const r = await q('select data from docs where path=$1', ['workspaces/' + wsId]);
  return r.rows[0]?.data || null;
}

// What this user may do inside one workspace: { read, write, role, owner, ws, personId }.
// personId is the user's own entry in the team, for staff.
export async function wsAccess(ctx, wsId) {
  ctx.wsCache ||= new Map();
  if (ctx.wsCache.has(wsId)) return ctx.wsCache.get(wsId);
  const ws = await loadWs(wsId);
  let a = { read: false, write: false, role: null, owner: false, ws };
  // A deleted business is gone for everyone but the platform admin, who can bring it back.
  if (ws?.deletedAt && !isAdmin(ctx.user)) a.ws = null;
  else if (ws) {
    if (isAdmin(ctx.user)) a = { read: true, write: true, role: 'owner', owner: true, ws };
    else if (ctx.user && ws.ownerUid === ctx.user.id) {
      const r = await q(`select id from docs where parent=$1 and data->>'uid'=$2 limit 1`, [`workspaces/${wsId}/people`, ctx.user.id]);
      a = { read: true, write: true, role: 'owner', owner: true, ws, personId: r.rows[0]?.id || null };
    }
    else {
      if (ctx.user) {
        const r = await q(
          `select id, data->>'role' as role from docs where parent=$1 and data->>'uid'=$2 limit 1`,
          [`workspaces/${wsId}/people`, ctx.user.id],
        );
        if (r.rows[0]) a = { read: true, write: true, role: r.rows[0].role, owner: false, ws, personId: r.rows[0].id };
      }
      // Samples can be browsed by anyone, as if by their owner, but never changed.
      if (!a.read && ws.example) a = { read: true, write: false, role: 'owner', owner: false, ws };
    }
  }
  ctx.wsCache.set(wsId, a);
  return a;
}

function roleAllowed(a, col) {
  const only = ROLE_ONLY[col];
  return !only || only.includes(a.role);
}
// Collections that come with a paid plan are closed on the basic plan.
function planAllowed(a, col) {
  if (PRO_COLS.has(col) && !isPaid(a.ws)) throw new AccessError(403, 'plan_required');
}

// Throws unless the user may read the collection at `path` (or a doc in it).
export async function assertRead(ctx, p) {
  if (p.top === 'jobtypes') return;
  if (p.top === 'requests') {
    if (!ctx.user) deny();
    return; // filtered per row in the query
  }
  if (p.segs.length <= 2) return; // the workspaces list is filtered per row
  const a = await wsAccess(ctx, p.wsId);
  if (!a.read || !roleAllowed(a, p.col)) deny();
  planAllowed(a, p.col);
}

// Throws unless the user may write to `p` with `data`; returns the data to store.
export async function checkWrite(ctx, p, op, data) {
  if (!ctx.user) throw new AccessError(401, 'login_required');
  const admin = isAdmin(ctx.user);
  if (p.top === 'jobtypes') { if (!admin) deny(); return data; }
  if (p.top === 'requests') {
    if (admin) return data;
    if (op !== 'add') deny();
    return { ...data, uid: ctx.user.id, userPhone: ctx.user.phone, status: 'در انتظار بررسی' };
  }
  // workspaces/{id}
  if (p.segs.length <= 2) {
    if (op === 'add') {
      if (data && 'page' in data) data = { ...data, page: await cleanPage(data.page, null, null, admin) };
      data = cleanBrand(data);
      if (admin) return data;
      const owned = await assertCanAddPanel(ctx.user);
      // Only the platform admin chooses a panel's plan, its dates and its paid period.
      const { example, unlisted, demoFor, order, legacy, plan, smsQuota, paidUntil, createdAt, deletedAt, deletedBy, ...rest } = data || {};
      return { ...rest, ownerUid: ctx.user.id, ...(await trialStart(ctx.user, owned)) };
    }
    const a = await wsAccess(ctx, p.wsId);
    if (!a.ws) throw new AccessError(404, 'not_found');
    if (!(a.owner || (a.write && a.role === 'gm'))) deny();
    if (data && 'page' in data) data = { ...data, page: await cleanPage(data.page, p.wsId, a.ws.page, admin) };
    data = cleanBrand(data);
    if (!admin && data) {
      // The free month counts from createdAt, and the panel's type decides its collections.
      const { example, unlisted, demoFor, order, legacy, ownerUid, plan, smsQuota, paidUntil, createdAt, type, deletedAt, deletedBy, ...rest } = data;
      return rest;
    }
    return data;
  }
  const a = await wsAccess(ctx, p.wsId);
  if (!a.write || !roleAllowed(a, p.col)) deny();
  planAllowed(a, p.col);
  if (!admin) assertActive(a.ws);
  // The SMS log is written only by the server when it sends.
  if (p.col === 'smslog' && !admin) deny();
  if (p.col === 'people') {
    if (!PEOPLE_EDITORS.includes(a.role)) deny();
    if (data && 'uid' in data && !admin) {
      // Only the owner may link a person to an account, and only to their own.
      if (!(a.owner && (data.uid === ctx.user.id || data.uid === ''))) {
        const { uid, ...rest } = data;
        data = rest;
      }
    }
  }
  // Who recorded something is the signed-in person, never a name the browser picked.
  if (data && !admin && p.col !== 'people') {
    if (op === 'add' && a.personId) {
      if ('by' in data) data = { ...data, by: a.personId };
      if (p.col === 'tasks' && 'from' in data) data = { ...data, from: a.personId };
    } else if (op === 'update' && 'by' in data) {
      const { by, ...rest } = data;
      data = rest;
    }
  }
  return data;
}

// Owning more than one business is a Pro feature: the first panel is free to make, and further
// panels need at least one of the user's own panels on an active Pro or VIP plan. Panels the
// user only works in as team staff do not count, and panels made before this rule stay.
// Returns how many panels the user owns now.
export async function assertCanAddPanel(user) {
  const r = await q(
    `select data from docs where parent='workspaces' and data->>'ownerUid'=$1 and coalesce(data->>'example','false')<>'true'
     and data->>'deletedAt' is null`,
    [user.id],
  );
  if (!r.rows.length) return 0;
  if (r.rows.some((x) => isPaid(x.data) && !isExpired(x.data))) return r.rows.length;
  throw new AccessError(403, 'multi_needs_pro');
}

// The server dates every new panel. An account's first panel starts its free month. A panel made
// after the owner deleted all their panels does not start a new one: it keeps the first free
// month's end date, which may already be past (then it needs a renewal like any other panel).
const DAY = 86400000;
async function trialStart(user, owned) {
  const now = Date.now();
  const u = (await q('select trial_until from users where id=$1', [user.id])).rows[0];
  const until = Number(u?.trial_until) || 0;
  if (!until) {
    await q('update users set trial_until=$2 where id=$1 and trial_until is null', [user.id, now + TRIAL_DAYS * DAY]);
    return { createdAt: now };
  }
  if (owned === 0) return { createdAt: now, paidUntil: new Date(until).toISOString().slice(0, 10) };
  return { createdAt: now };
}

// SQL filter for listing the top-level workspaces collection.
export async function workspaceFilter(ctx) {
  if (isAdmin(ctx.user)) return { sql: 'true', params: [] };
  // Private demos (unlisted samples) open only from their link, through /api/demo/:id.
  const sample = `((data->>'example')='true' and coalesce(data->>'unlisted','false')<>'true')`;
  if (!ctx.user) return { sql: sample, params: [] };
  return {
    sql: `data->>'deletedAt' is null and (${sample} or data->>'ownerUid'=$U or id in (
      select split_part(parent,'/',2) from docs where parent like 'workspaces/%/people' and data->>'uid'=$U))`,
    params: [ctx.user.id],
  };
}
