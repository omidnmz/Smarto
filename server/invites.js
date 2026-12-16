import { q, pool } from './db.js';
import { newId, sha256, inviteCode, cleanCode } from './ids.js';
import { isAdmin, wsAccess, AccessError } from './access.js';
import { bus } from './store.js';

// Until phone numbers can be proven by SMS, nobody gets in on a phone number alone:
// - a new account needs a signup code from the platform admin, or a staff code from a business;
// - a team member is linked to a business by a staff code the owner (or GM) made for that person,
//   unless their account has proven its phone with a login code.
const SIGNUP_DAYS = 30;
const MAX_DAYS = 365;
const STAFF_DAYS = 7;
const pepper = () => process.env.SESSION_SECRET || 'dev-secret';
const hashOf = (code) => sha256('invite:' + code + pepper());
const day = 864e5;

// Finds a usable invite for a typed code, or throws bad_invite. `c` is a client inside a transaction.
async function lockInvite(c, raw) {
  const code = cleanCode(raw);
  if (code.length !== 10) throw new AccessError(400, 'bad_invite');
  const r = await c.query('select * from invites where code_hash=$1 for update', [hashOf(code)]);
  const inv = r.rows[0];
  if (!inv || inv.used_by || Number(inv.expires_at) < Date.now()) throw new AccessError(400, 'bad_invite');
  if (inv.kind === 'shared' && inv.max_uses != null && inv.uses >= inv.max_uses) throw new AccessError(400, 'bad_invite');
  return inv;
}

// Checks a staff invite against the account's phone and returns the person path it links.
async function staffTarget(c, inv, phone) {
  const path = `workspaces/${inv.ws_id}/people/${inv.person_id}`;
  const r = await c.query('select data from docs where path=$1 for update', [path]);
  const person = r.rows[0]?.data;
  if (!person) throw new AccessError(400, 'bad_invite');
  if (person.uid) throw new AccessError(409, 'already_joined');
  if (person.phone !== phone) throw new AccessError(400, 'invite_phone');
  return path;
}

async function useInvite(c, inv, user) {
  let linked = null;
  if (inv.kind === 'staff') {
    linked = await staffTarget(c, inv, user.phone);
    await c.query(
      `update docs set data = data || jsonb_build_object('uid', $2::text), updated_at=$3 where path=$1`,
      [linked, user.id, Date.now()],
    );
  }
  if (inv.kind === 'shared') await c.query('update invites set uses=uses+1, used_at=$2 where id=$1', [inv.id, Date.now()]);
  else await c.query('update invites set used_by=$2, used_at=$3, uses=1 where id=$1', [inv.id, user.id, Date.now()]);
  return linked;
}

const announceLink = (path) => {
  if (!path) return;
  bus.emit('change', path.split('/').slice(0, -1).join('/'));
  bus.emit('change', 'workspaces');
};

async function tx(fn) {
  const c = await pool.connect();
  try {
    await c.query('begin');
    const out = await fn(c);
    await c.query('commit');
    return out;
  } catch (e) {
    await c.query('rollback').catch(() => {});
    throw e;
  } finally {
    c.release();
  }
}

// Makes a new account with an invite code, in one transaction: a wrong code creates nothing,
// and a code is used only once even if two people try it at the same moment.
// `insertUser(c, inviteId)` inserts the account and returns { id, phone }.
export async function signupWithInvite(rawCode, insertUser) {
  let linked = null;
  const user = await tx(async (c) => {
    const inv = await lockInvite(c, rawCode);
    const u = await insertUser(c, inv.id);
    linked = await useInvite(c, inv, u);
    return u;
  });
  announceLink(linked);
  return user;
}

export function inviteRoutes(app) {
  const perUser = {
    config: { rateLimit: { max: 10, timeWindow: '10 minutes', keyGenerator: (req) => 'inv:' + (req.user?.id || req.ip) } },
  };

  // A signed-in account joins a business with the code its owner sent.
  app.post('/api/invite/accept', perUser, async (req) => {
    if (!req.user) throw new AccessError(401, 'login_required');
    let linked = null;
    await tx(async (c) => {
      const inv = await lockInvite(c, req.body?.code);
      if (inv.kind !== 'staff') throw new AccessError(400, 'bad_invite');
      linked = await useInvite(c, inv, req.user);
    });
    announceLink(linked);
    return { ok: true, ws: linked.split('/')[1] };
  });

  // The owner or GM makes a code for one team member. A new code replaces any unused older one.
  app.post('/api/invite/staff', async (req) => {
    if (!req.user) throw new AccessError(401, 'login_required');
    const wsId = String(req.body?.ws || '');
    const personId = String(req.body?.person || '');
    const a = await wsAccess({ user: req.user }, wsId);
    if (!a.ws) throw new AccessError(404, 'not_found');
    if (a.ws.example && !isAdmin(req.user)) throw new AccessError(403, 'permission_denied');
    if (!(a.owner || (a.write && a.role === 'gm'))) throw new AccessError(403, 'permission_denied');
    const person = (await q('select data from docs where path=$1', [`workspaces/${wsId}/people/${personId}`])).rows[0]?.data;
    if (!person) throw new AccessError(404, 'not_found');
    if (person.uid) throw new AccessError(409, 'already_joined');
    if (!/^09\d{9}$/.test(person.phone || '')) throw new AccessError(400, 'no_phone');
    const code = inviteCode();
    const expiresAt = Date.now() + STAFF_DAYS * day;
    await q(`delete from invites where kind='staff' and ws_id=$1 and person_id=$2 and used_by is null`, [wsId, personId]);
    await q(
      `insert into invites(id,code_hash,kind,ws_id,person_id,created_by,created_at,expires_at) values($1,$2,'staff',$3,$4,$5,$6,$7)`,
      [newId(), hashOf(code), wsId, personId, req.user.id, Date.now(), expiresAt],
    );
    return { code, expiresAt };
  });

  const needAdmin = (req) => {
    if (!req.user) throw new AccessError(401, 'login_required');
    if (!isAdmin(req.user)) throw new AccessError(403, 'permission_denied');
  };

  // Signup codes the admin hands to pilot customers: a one-time code for one person, or a shared
  // code for many (for example everyone who joins this month), with an optional cap on uses.
  // The code itself is shown only once.
  app.post('/api/admin/invites', async (req) => {
    needAdmin(req);
    const note = String(req.body?.note || '').trim().slice(0, 100);
    const shared = req.body?.shared === true;
    const days = Math.min(MAX_DAYS, Math.max(1, Math.floor(Number(req.body?.days) || SIGNUP_DAYS)));
    const cap = Math.floor(Number(req.body?.maxUses) || 0);
    const maxUses = shared ? (cap > 0 ? Math.min(cap, 100000) : null) : 1;
    const code = inviteCode();
    const id = newId();
    const expiresAt = Date.now() + days * day;
    await q(
      `insert into invites(id,code_hash,kind,note,created_by,created_at,expires_at,max_uses) values($1,$2,$3,$4,$5,$6,$7,$8)`,
      [id, hashOf(code), shared ? 'shared' : 'signup', note, req.user.id, Date.now(), expiresAt, maxUses],
    );
    return { id, code, expiresAt, shared, maxUses };
  });

  app.get('/api/admin/invites', async (req) => {
    needAdmin(req);
    const r = await q(
      `select i.id, i.kind, i.note, i.created_at, i.expires_at, i.used_at, i.uses, i.max_uses,
         coalesce((select json_agg(u.phone order by u.created_at) from users u where u.invite_id=i.id or u.id=i.used_by), '[]') as phones
       from invites i where i.kind in ('signup','shared') order by i.created_at desc limit 300`,
    );
    return {
      invites: r.rows.map((x) => ({
        id: x.id, shared: x.kind === 'shared', note: x.note, createdAt: Number(x.created_at), expiresAt: Number(x.expires_at),
        usedAt: Number(x.used_at) || null, uses: x.uses, maxUses: x.max_uses, phones: x.phones,
      })),
    };
  });

  app.delete('/api/admin/invites', async (req) => {
    needAdmin(req);
    // Revoking ends the code now and keeps its history.
    await q(`update invites set expires_at=$2 where id=$1 and kind in ('signup','shared') and expires_at>$2`, [String(req.query?.id || ''), Date.now()]);
    return { ok: true };
  });
}
