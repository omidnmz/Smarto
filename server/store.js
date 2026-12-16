import { EventEmitter } from 'node:events';
import { q, pool } from './db.js';
import { newId, normalizePhone } from './ids.js';
import { parsePath, assertRead, checkWrite, workspaceFilter, isAdmin, wsAccess, AccessError } from './access.js';
import * as costs from './costs.js';

// Every write announces the collection it touched; open streams decide who hears it.
export const bus = new EventEmitter();
bus.setMaxListeners(0);
const announce = (parent) => bus.emit('change', parent);

const MAX_DOC = 64 * 1024;
const now = () => Date.now();
const asObject = (d) => {
  if (!d || typeof d !== 'object' || Array.isArray(d)) throw new AccessError(400, 'bad_data');
  if (JSON.stringify(d).length > MAX_DOC) throw new AccessError(413, 'too_large');
  // Keys starting with _ are added by the server when reading; never store them.
  return Object.fromEntries(Object.entries(d).filter(([k]) => !k.startsWith('_')));
};
// Normalizes a person's phone and, if someone already signed up with it, links them.
// Workspace-level side effects (cost control) run around writes to workspace collections.
async function hooked(ctx, p, op, data) {
  if (!p.col) return data;
  return costs.beforeWrite(p, op, data, await wsAccess(ctx, p.wsId));
}

async function cleanPerson(p, data) {
  if (p.col === 'people' && data && typeof data.phone === 'string') {
    data.phone = normalizePhone(data.phone) || data.phone.trim();
    if (!data.uid && /^09\d{9}$/.test(data.phone)) {
      const u = await q('select id from users where phone=$1', [data.phone]);
      if (u.rows[0]) data.uid = u.rows[0].id;
    }
  }
  return data;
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
  return r.rows.map((x) => ({ id: x.id, data: x.data }));
}

export async function add(ctx, path, data) {
  const p = parsePath(path, 'col');
  data = await cleanPerson(p, await checkWrite(ctx, p, 'add', asObject(data)));
  data = await hooked(ctx, p, 'add', data);
  const id = newId();
  await q('insert into docs(path,parent,id,data,updated_at) values($1,$2,$3,$4,$5)', [`${path}/${id}`, path, id, data, now()]);
  announce(path);
  if (p.col) (await costs.afterAdd(p, data)).forEach(announce);
  return id;
}

export async function update(ctx, path, data, { replace = false } = {}) {
  const p = parsePath(path, 'doc');
  data = await cleanPerson(p, await checkWrite(ctx, p, replace ? 'set' : 'update', asObject(data)));
  data = await hooked(ctx, p, replace ? 'set' : 'update', data);
  const parent = p.segs.slice(0, -1).join('/');
  const id = p.segs[p.segs.length - 1];
  if (p.top === 'requests' || p.segs.length === 2) {
    // Workspace and request docs must already exist; nobody creates them by path.
    const ex = await q('select 1 from docs where path=$1', [path]);
    if (!ex.rows[0]) throw new AccessError(404, 'not_found');
  }
  const sql = replace
    ? `insert into docs(path,parent,id,data,updated_at) values($1,$2,$3,$4,$5)
       on conflict(path) do update set data=excluded.data, updated_at=excluded.updated_at`
    : `insert into docs(path,parent,id,data,updated_at) values($1,$2,$3,$4,$5)
       on conflict(path) do update set data=docs.data || excluded.data, updated_at=excluded.updated_at`;
  await q(sql, [path, parent, id, data, now()]);
  announce(parent);
  if (p.col) (await costs.afterUpdate(p, data, await wsAccess(ctx, p.wsId))).forEach(announce);
}

export async function remove(ctx, path) {
  const p = parsePath(path, 'doc');
  if (p.segs.length === 2 && p.top === 'workspaces') {
    const a = await wsAccess(ctx, p.wsId);
    if (!a.owner) throw new AccessError(403, 'permission_denied');
    await q(`delete from docs where path=$1 or path like $2`, [path, `${path}/%`]);
    announce('workspaces');
    return;
  }
  await checkWrite(ctx, p, 'delete', null);
  const parent = p.segs.slice(0, -1).join('/');
  const r = await q('delete from docs where path=$1 returning data', [path]);
  announce(parent);
  if (p.col && r.rows[0]) (await costs.afterRemove(p, r.rows[0].data)).forEach(announce);
}

// Links people the owner added by phone to the account that just logged in with that phone.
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
