import { EventEmitter } from 'node:events';
import { q, pool } from './db.js';
import { newId, normalizePhone } from './ids.js';
import { parsePath, assertRead, checkWrite, workspaceFilter, isAdmin, wsAccess, AccessError, adminLog } from './access.js';
import * as costs from './costs.js';
import { filterRows, checkRecord } from './policy.js';
import { touch, track } from './metrics.js';
import * as sales from './sales.js';
import * as appts from './appts.js';
import * as plans from './plans.js';
import { cleanRecord } from './validate.js';
import * as cashup from './cashup.js';
import * as approvals from './approvals.js';

// Every write announces the collection it touched; open streams decide who hears it.
export const bus = new EventEmitter();
bus.setMaxListeners(0);
const announce = (parent) => bus.emit('change', parent);

const MAX_DOC = 64 * 1024;
const now = () => Date.now();
const asObject = (d, p) => {
  if (!d || typeof d !== 'object' || Array.isArray(d)) throw new AccessError(400, 'bad_data');
  if (JSON.stringify(d).length > MAX_DOC) throw new AccessError(413, 'too_large');
  // Keys starting with _ are added by the server when reading; never store them.
  const data = Object.fromEntries(Object.entries(d).filter(([k]) => !k.startsWith('_')));
  // Records in a business's collections have their amounts and dates checked (server/validate.js).
  return p?.col ? cleanRecord(data) : data;
};
// Workspace-level side effects (cost control) run around writes to workspace collections.
async function hooked(ctx, p, op, data, old = null) {
  if (p.top === 'workspaces' && p.segs.length <= 2) {
    // A new panel starts on the basic plan unless the admin makes it.
    const a = op === 'add' ? { ws: {} } : await wsAccess(ctx, p.wsId);
    return plans.beforeWsWrite(data, a, isAdmin(ctx.user));
  }
  if (!p.col) return data;
  const a = await wsAccess(ctx, p.wsId);
  data = plans.beforeWrite(p, data, a, isAdmin(ctx.user));
  data = await cashup.beforeWrite(p, op, data, a);
  data = approvals.beforeWrite(p, op, data, a, old);
  return appts.beforeWrite(p, op, await sales.beforeWrite(p, op, await costs.beforeWrite(p, op, data, a), a));
}

// Normalizes a person's phone and, if an account has proven that phone with a login code, links it.
// An account that only typed the phone at signup is linked by the owner's invite code instead.
async function cleanPerson(p, data) {
  if (p.col === 'people' && data && typeof data.phone === 'string') {
    data.phone = normalizePhone(data.phone) || data.phone.trim();
    if (!data.uid && /^09\d{9}$/.test(data.phone)) {
      const u = await q('select id from users where phone=$1 and phone_verified', [data.phone]);
      if (u.rows[0]) data.uid = u.rows[0].id;
    }
  }
  return data;
}

const stored = async (path) => (await q('select data from docs where path=$1', [path])).rows[0]?.data || null;
// Records a change in the business's history: who, when, and the record before and after.
// A deleted record lives on there and the owner can bring it back.
const SKIP_HISTORY = new Set(['smslog']);
async function log(ctx, p, op, id, before, after) {
  if (!p.wsId || !p.col || SKIP_HISTORY.has(p.col)) return;
  await q(
    'insert into history(ws_id,col,doc_id,op,by_uid,by_phone,at,before,after) values($1,$2,$3,$4,$5,$6,$7,$8,$9)',
    [p.wsId, p.col, id, op, ctx.user?.id || null, ctx.user?.phone || null, now(), before, after],
  );
}
const storedDoc = async (path) => (await q('select data from docs where path=$1', [path])).rows[0]?.data || null;
// The platform admin's changes to businesses it does not own, and to platform data, go in the admin log.
async function logAdmin(ctx, op, path, data) {
  if (!isAdmin(ctx.user)) return;
  const p = parsePath(path, path.split('/').length % 2 ? 'col' : 'doc');
  if (p.wsId) {
    const a = await wsAccess(ctx, p.wsId);
    if (a.ws?.ownerUid === ctx.user.id) return;
  }
  const keys = data && typeof data === 'object' ? Object.keys(data).slice(0, 20) : [];
  const detail = p.segs.length === 2 && p.top === 'workspaces' && data ? Object.fromEntries(keys.filter((k) => ['plan', 'paidUntil', 'smsQuota', 'deletedAt', 'ownerUid', 'page'].includes(k)).map((k) => [k, data[k]])) : { fields: keys };
  await adminLog(ctx.user, op, path, detail);
}

// Pages that already have a collection ask only for what changed after `since` (from the cursor
// of their last read): changed docs, plus the ids deleted since. Tombstones are kept for
// TOMBSTONE_DAYS; a page whose cursor is older reads the whole collection again.
export const TOMBSTONE_DAYS = 14;
const SLACK = 5000; // covers writes still in flight when the cursor was taken, and clock drift

export async function listSince(ctx, path, since) {
  const cursor = now() - SLACK;
  const s = Number(since);
  const p = parsePath(path, 'col');
  if (!(s > 0) || s < now() - TOMBSTONE_DAYS * 864e5 || path === 'workspaces' || path === 'requests' || !p.col) {
    return { docs: await list(ctx, path), cursor, full: true };
  }
  // Goes through list() so every read rule that applies to a full read applies here too.
  const [docs, t] = await Promise.all([
    list(ctx, path, s),
    q('select distinct id from tombstones where parent=$1 and at>$2', [path, s]),
  ]);
  const changed = new Set(docs.map((x) => x.id));
  return {
    docs,
    deleted: t.rows.map((x) => x.id).filter((id) => !changed.has(id)),
    cursor,
    full: false,
  };
}

export async function pruneTombstones() {
  await q('delete from tombstones where at < $1', [now() - TOMBSTONE_DAYS * 864e5]);
}

export async function list(ctx, path, since = 0) {
  const p = parsePath(path, 'col');
  await assertRead(ctx, p);
  let r;
  if (path === 'workspaces') {
    const f = await workspaceFilter(ctx);
    r = await q(`select id, data from docs where parent='workspaces' and ${f.sql.replaceAll('$U', '$1')}`, f.params);
    const member = new Set();
    if (ctx.user) {
      const m = await q(`select split_part(parent,'/',2) as ws from docs where parent like 'workspaces/%/people' and data->>'uid'=$1`, [ctx.user.id]);
      m.rows.forEach((x) => member.add(x.ws));
    }
    return r.rows.map((x) => ({
      id: x.id,
      data: {
        ...x.data,
        _access: ctx.user && x.data.ownerUid === ctx.user.id ? 'owner' : member.has(x.id) ? 'member' : x.data.example ? 'example' : 'admin',
      },
    }));
  } else if (path === 'requests' && !isAdmin(ctx.user)) {
    r = await q(`select id, data from docs where parent='requests' and data->>'uid'=$1`, [ctx.user.id]);
  } else {
    r = since > 0
      ? await q('select id, data from docs where parent=$1 and updated_at>$2', [path, since])
      : await q('select id, data from docs where parent=$1', [path]);
  }
  if (p.col) {
    const rows = p.col === 'people' ? await hidePay(ctx, p, r.rows) : r.rows.map((x) => ({ id: x.id, data: x.data }));
    const a = await wsAccess(ctx, p.wsId);
    return plans.filterRead(p, await filterRows(a, p, rows), a, isAdmin(ctx.user));
  }
  return r.rows.map((x) => ({ id: x.id, data: x.data }));
}

// Pay is as private as the salaries book: only the owner and the GM see everyone's pay type,
// pay and commission. Everyone else sees only their own (a stylist needs their share).
const PAY_FIELDS = ['payType', 'pay', 'commission'];
const PAY_READERS = ['owner', 'gm'];
async function hidePay(ctx, p, rows) {
  const a = await wsAccess(ctx, p.wsId);
  const all = isAdmin(ctx.user) || a.owner || PAY_READERS.includes(a.role);
  return rows.map((x) => {
    if (all || (ctx.user && x.data.uid === ctx.user.id)) return { id: x.id, data: x.data };
    const data = { ...x.data };
    PAY_FIELDS.forEach((k) => delete data[k]);
    return { id: x.id, data };
  });
}

export async function add(ctx, path, data) {
  return (await addDoc(ctx, path, data)).id;
}

// Adds a doc and also gives back what was stored, for numbers the server handed out.
export async function addDoc(ctx, path, data) {
  const p = parsePath(path, 'col');
  data = await cleanPerson(p, await checkWrite(ctx, p, 'add', asObject(data, p)));
  if (p.col) data = await checkRecord(await wsAccess(ctx, p.wsId), p, 'add', null, data);
  data = await hooked(ctx, p, 'add', data);
  const id = newId();
  await q('insert into docs(path,parent,id,data,updated_at) values($1,$2,$3,$4,$5)', [`${path}/${id}`, path, id, data, now()]);
  await log(ctx, p, 'add', id, null, data);
  announce(path);
  if (p.col) [...await costs.afterAdd(p, data), ...await sales.afterAdd(p, id, data)].forEach(announce);
  await logAdmin(ctx, 'add', `${path}/${id}`, data);
  if (p.top === 'workspaces' && p.segs.length === 1 && ctx.user && !isAdmin(ctx.user)) await track('ws_created', { uid: ctx.user.id, ws: id, props: { type: data.type || '' } });
  else await touch(ctx, p, 'add');
  return { id, data };
}

export async function update(ctx, path, data, { replace = false } = {}) {
  const p = parsePath(path, 'doc');
  data = await cleanPerson(p, await checkWrite(ctx, p, replace ? 'set' : 'update', asObject(data, p)));
  const old = p.col ? await stored(path) : null;
  if (p.col) data = await checkRecord(await wsAccess(ctx, p.wsId), p, replace ? 'set' : 'update', old, data);
  data = await hooked(ctx, p, replace ? 'set' : 'update', data, old);
  const parent = p.segs.slice(0, -1).join('/');
  const id = p.segs[p.segs.length - 1];
  if (p.top === 'requests' || p.segs.length === 2) {
    // Workspace and request docs must already exist; nobody creates them by path.
    const ex = await q('select 1 from docs where path=$1', [path]);
    if (!ex.rows[0]) throw new AccessError(404, 'not_found');
  }
  const before = p.col ? await storedDoc(path) : null;
  const sql = replace
    ? `insert into docs(path,parent,id,data,updated_at) values($1,$2,$3,$4,$5)
       on conflict(path) do update set data=excluded.data, updated_at=excluded.updated_at`
    : `insert into docs(path,parent,id,data,updated_at) values($1,$2,$3,$4,$5)
       on conflict(path) do update set data=docs.data || excluded.data, updated_at=excluded.updated_at`;
  const w = await q(`${sql} returning data`, [path, parent, id, data, now()]);
  await log(ctx, p, before ? (replace ? 'set' : 'update') : 'add', id, before, w.rows[0]?.data || data);
  announce(parent);
  if (p.col) [...await costs.afterUpdate(p, data, await wsAccess(ctx, p.wsId)), ...await sales.afterUpdate(p, data)].forEach(announce);
  await logAdmin(ctx, replace ? 'set' : 'update', path, data);
  await touch(ctx, p, 'update');
}

export async function remove(ctx, path) {
  const p = parsePath(path, 'doc');
  if (p.segs.length === 2 && p.top === 'workspaces') {
    const a = await wsAccess(ctx, p.wsId);
    if (!a.owner) throw new AccessError(403, 'permission_denied');
    await logAdmin(ctx, 'delete', path, { name: a.ws?.name });
    // Kept, hidden and read-only: only the platform admin can see it and bring it back.
    await q(`update docs set data = data || $2::jsonb, updated_at=$3 where path=$1`,
      [path, JSON.stringify({ deletedAt: now(), deletedBy: ctx.user.id }), now()]);
    announce('workspaces');
    return;
  }
  await checkWrite(ctx, p, 'delete', null);
  if (p.col) await checkRecord(await wsAccess(ctx, p.wsId), p, 'delete', await stored(path), null);
  await logAdmin(ctx, 'delete', path, null);
  const parent = p.segs.slice(0, -1).join('/');
  const r = await q('delete from docs where path=$1 returning data', [path]);
  if (r.rows[0]) await log(ctx, p, 'delete', p.segs[3], r.rows[0].data, null);
  announce(parent);
  if (p.col && r.rows[0]) [...await costs.afterRemove(p, r.rows[0].data), ...await sales.afterRemove(p, r.rows[0].data)].forEach(announce);
  await touch(ctx, p, 'delete');
}

// The history of a business, newest first, for its owner and GM.
export async function history(ctx, wsId, { before, col } = {}) {
  const a = await wsAccess(ctx, wsId);
  if (!a.ws || !a.read) throw new AccessError(404, 'not_found');
  if (!(a.owner || a.role === 'gm') || (a.ws.example && !isAdmin(ctx.user))) throw new AccessError(403, 'permission_denied');
  const params = [wsId];
  let where = 'ws_id=$1';
  if (Number(before) > 0) { params.push(Number(before)); where += ` and id<$${params.length}`; }
  if (col) { params.push(String(col)); where += ` and col=$${params.length}`; }
  const r = await q(`select * from history where ${where} order by id desc limit 100`, params);
  return r.rows.map((x) => ({
    id: Number(x.id), col: x.col, docId: x.doc_id, op: x.op, byUid: x.by_uid, byPhone: x.by_phone,
    at: Number(x.at), before: x.before, after: x.after, restoredAt: Number(x.restored_at) || null,
  }));
}

// Brings a deleted record back, as it was, under its old id. Stock and other side effects run
// as for a new record.
export async function restore(ctx, wsId, historyId) {
  const a = await wsAccess(ctx, wsId);
  if (!a.ws || !(a.owner || a.role === 'gm') || !a.write) throw new AccessError(403, 'permission_denied');
  const h = (await q(`select * from history where id=$1 and ws_id=$2 and op='delete'`, [Number(historyId) || 0, wsId])).rows[0];
  if (!h) throw new AccessError(404, 'not_found');
  if (h.restored_at) throw new AccessError(409, 'already_restored');
  const parent = `workspaces/${wsId}/${h.col}`;
  const path = `${parent}/${h.doc_id}`;
  if (await storedDoc(path)) throw new AccessError(409, 'exists');
  const p = parsePath(path, 'doc');
  const pc = parsePath(parent, 'col');
  let data = await checkWrite(ctx, pc, 'add', { ...h.before });
  data = await hooked(ctx, pc, 'add', data);
  await q('insert into docs(path,parent,id,data,updated_at) values($1,$2,$3,$4,$5)', [path, parent, h.doc_id, data, now()]);
  await q('update history set restored_at=$2 where id=$1', [h.id, now()]);
  await log(ctx, p, 'restore', h.doc_id, null, data);
  announce(parent);
  [...await costs.afterAdd(pc, data), ...await sales.afterAdd(pc, h.doc_id, data)].forEach(announce);
}

// Links people the owner added by phone to the account that just proved that phone with a login code.
export async function linkInvites(user) {
  const r = await q(
    `update docs set data = data || jsonb_build_object('uid', $1::text), updated_at=$3
     where parent like 'workspaces/%/people' and data->>'phone'=$2 and coalesce(data->>'uid','')=''
     returning parent`,
    [user.id, user.phone, now()],
  );
  new Set(r.rows.map((x) => x.parent)).forEach(announce);
  if (r.rows.length) announce('workspaces');
}

// Whether a change to `parent` should be pushed to this viewer.
export async function canHear(ctx, parent) {
  try {
    const p = parsePath(parent, 'col');
    await assertRead(ctx, p);
    return true;
  } catch {
    return false;
  }
}

export { pool };

// A new business with its first records (owner, team, menu or products, a first task), made in
// one transaction: either all of it is stored or none of it, so a dropped connection never leaves
// a half-made panel behind.
const SETUP_COLS = new Set(['people', 'products', 'menu', 'services', 'tasks']);
const MAX_SETUP_DOCS = 300;
export async function createBusiness(ctx, body) {
  const wp = parsePath('workspaces', 'col');
  const ws = await checkWrite(ctx, wp, 'add', asObject(body?.ws));
  const list = Array.isArray(body?.docs) ? body.docs : [];
  if (list.length > MAX_SETUP_DOCS) throw new AccessError(400, 'bad_data');
  const id = newId();
  const docs = [];
  for (const d of list) {
    const col = String(d?.col || '');
    if (!SETUP_COLS.has(col)) throw new AccessError(400, 'bad_path');
    const p = parsePath(`workspaces/${id}/${col}`, 'col');
    let data = asObject(d.data, p);
    if (col === 'people') {
      // Only the owner's own record is tied to an account here: the owner of the new panel.
      const { uid, ...rest } = data;
      data = rest.role === 'owner' && ws.ownerUid && uid === ws.ownerUid ? { ...rest, uid } : rest;
      if (rest.role === 'owner' && docs.some((x) => x.col === 'people' && x.data.role === 'owner')) throw new AccessError(400, 'bad_data');
      data = await cleanPerson(p, data);
    }
    docs.push({ col, id: newId(), data: { ...data, createdAt: now() } });
  }
  // A record can point at another one of the same request by its place in the list ("$0" is the
  // first), e.g. the first task is from and for the owner, whose id is made here.
  for (const d of docs) {
    for (const k of ['from', 'to']) {
      const m = typeof d.data[k] === 'string' && /^\$(\d+)$/.exec(d.data[k]);
      if (m) d.data[k] = docs[Number(m[1])]?.id || '';
    }
  }
  const c = await pool.connect();
  try {
    await c.query('begin');
    const t = now();
    await c.query('insert into docs(path,parent,id,data,updated_at) values($1,$2,$3,$4,$5)', [`workspaces/${id}`, 'workspaces', id, ws, t]);
    for (const d of docs) {
      const parent = `workspaces/${id}/${d.col}`;
      await c.query('insert into docs(path,parent,id,data,updated_at) values($1,$2,$3,$4,$5)', [`${parent}/${d.id}`, parent, d.id, d.data, t]);
    }
    await c.query('commit');
  } catch (e) {
    await c.query('rollback').catch(() => {});
    throw e;
  } finally {
    c.release();
  }
  announce('workspaces');
  new Set(docs.map((d) => `workspaces/${id}/${d.col}`)).forEach(announce);
  await logAdmin(ctx, 'add', `workspaces/${id}`, ws);
  if (ctx.user && !isAdmin(ctx.user)) await track('ws_created', { uid: ctx.user.id, ws: id, props: { type: ws.type || '' } });
  return { id, ws, ids: docs.map((d) => d.id) };
}
