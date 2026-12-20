import { q } from './db.js';
import { isAdmin, isAdminPhone, adminLog, AccessError } from './access.js';
import { paidUntil } from './subscription.js';
import { hashPassword, tempPassword } from './ids.js';

// The platform admin's own panel: every account and every business, with plans and blocking.
const need = (req) => {
  if (!req.user) throw new AccessError(401, 'login_required');
  if (!isAdmin(req.user)) throw new AccessError(isAdminPhone(req.user.phone) ? 401 : 403, isAdminPhone(req.user.phone) ? 'totp_required' : 'permission_denied');
};

export function adminRoutes(app) {
  app.get('/api/admin/overview', async (req) => {
    need(req);
    const [users, wss, members, active] = await Promise.all([
      q('select id, phone, created_at, last_login, coalesce(blocked,false) as blocked, password_hash is not null as has_password from users order by created_at desc'),
      q(`select id, data from docs where parent='workspaces'`),
      q(`select split_part(parent,'/',2) as ws, data->>'uid' as uid, data->>'role' as role, data->>'name' as name from docs where parent like 'workspaces/%/people'`),
      q(`select split_part(path,'/',2) as ws, max(updated_at) as t from docs where path like 'workspaces/%/%' group by 1`),
    ]);
    const last = Object.fromEntries(active.rows.map((r) => [r.ws, Number(r.t)]));
    const people = {};
    const memberOf = {};
    for (const m of members.rows) {
      people[m.ws] = (people[m.ws] || 0) + 1;
      if (m.uid) (memberOf[m.uid] ||= []).push({ ws: m.ws, role: m.role });
    }
    const phoneOf = Object.fromEntries(users.rows.map((u) => [u.id, u.phone]));
    return {
      users: users.rows.map((u) => ({
        id: u.id, phone: u.phone, createdAt: Number(u.created_at), lastLogin: Number(u.last_login) || null,
        blocked: u.blocked, hasPassword: u.has_password, admin: isAdmin(u), panels: memberOf[u.id] || [],
      })),
      workspaces: wss.rows.map((w) => ({
        id: w.id, name: w.data.name, type: w.data.type, typeLabel: w.data.typeLabel || '', plan: w.data.plan || 'basic',
        example: !!w.data.example, unlisted: !!w.data.unlisted, template: !!w.data.template, deleted: !!w.data.deletedAt, deletedAt: Number(w.data.deletedAt) || null, paidUntil: paidUntil(w.data), trial: !w.data.paidUntil, ownerUid: w.data.ownerUid || '', ownerPhone: phoneOf[w.data.ownerUid] || '',
        createdAt: Number(w.data.createdAt) || null, teamSize: w.data.teamSize || '', people: people[w.id] || 0, lastActive: last[w.id] || null,
      })),
    };
  });

  app.get('/api/admin/log', async (req) => {
    need(req);
    const r = await q(
      `select l.id, l.at, l.action, l.target, l.detail, u.phone from admin_log l left join users u on u.id=l.uid order by l.id desc limit 300`,
    );
    return { items: r.rows.map((x) => ({ id: Number(x.id), at: Number(x.at), action: x.action, target: x.target, detail: x.detail, phone: x.phone || '' })) };
  });

  // Blocking signs the account out everywhere and stops it from logging in again.
  app.post('/api/admin/user', async (req) => {
    need(req);
    const id = String(req.body?.id || '');
    const blocked = req.body?.blocked === true;
    const u = (await q('select id, phone from users where id=$1', [id])).rows[0];
    if (!u) throw new AccessError(404, 'not_found');
    if (isAdmin(u)) throw new AccessError(400, 'cannot_block_admin');
    await q('update users set blocked=$2 where id=$1', [id, blocked]);
    if (blocked) await q('delete from sessions where user_id=$1', [id]);
    await adminLog(req.user, blocked ? 'block_user' : 'unblock_user', u.phone);
    return { ok: true };
  });

  // A forgotten password: the admin gives the user a one-time 6-digit password by phone,
  // which signs the account out everywhere. The user changes it from «حساب من».
  app.post('/api/admin/password', async (req) => {
    need(req);
    const u = (await q('select id, phone from users where id=$1', [String(req.body?.id || '')])).rows[0];
    if (!u) throw new AccessError(404, 'not_found');
    if (isAdmin(u)) throw new AccessError(400, 'cannot_reset_admin');
    const password = tempPassword();
    await q('update users set password_hash=$2, failed_logins=0, locked_until=0 where id=$1', [u.id, hashPassword(password)]);
    await q('delete from sessions where user_id=$1', [u.id]);
    await adminLog(req.user, 'temp_password', u.phone);
    return { password };
  });
}
