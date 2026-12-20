import { q, pool } from './db.js';
import { AccessError, isAdmin, isAdminPhone, adminLog } from './access.js';
import { newId } from './ids.js';
import { bus } from './store.js';

// A panel's own look: the business's logo (every plan) and its main colour (Pro and VIP; the
// plan lock is in plans.js). The panel builds every other shade from that one colour.
// Private demos: a copy of a sample, under the prospect's name and logo, that is not listed on the
// site and opens only from its link (/d/<id>). Only the platform admin makes them.

// A logo is a small raster image the panel has already resized (SVG could carry script).
const LOGO = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/;
const MAX_LOGO = 40000; // the whole workspace record stays under store.js's 64 KB
const COLOR = /^#[0-9a-f]{6}$/;
const bad = (code) => { throw new AccessError(400, code); };

// Checks the look fields of a workspace write; '' or null removes them.
export function cleanBrand(data) {
  if (!data) return data;
  const out = { ...data };
  if ('logo' in out) {
    const v = out.logo;
    if (v === null || v === '') out.logo = '';
    else if (typeof v !== 'string' || v.length > MAX_LOGO || !LOGO.test(v)) bad('bad_logo');
  }
  if ('brandColor' in out) {
    const v = typeof out.brandColor === 'string' ? out.brandColor.toLowerCase() : out.brandColor;
    if (v === null || v === '') out.brandColor = '';
    else if (typeof v !== 'string' || !COLOR.test(v)) bad('bad_color');
    else out.brandColor = v;
  }
  return out;
}

const need = (req) => {
  if (!req.user) throw new AccessError(401, 'login_required');
  if (!isAdmin(req.user)) throw new AccessError(isAdminPhone(req.user.phone) ? 401 : 403, isAdminPhone(req.user.phone) ? 'totp_required' : 'permission_denied');
};
const DEMO_ID = /^d[A-Za-z0-9]{16}$/;

export function brandRoutes(app) {
  // Anyone with the link sees a demo (or any sample), read-only like every sample.
  app.get('/api/demo/:id', async (req) => {
    const r = await q(`select id, data from docs where path=$1`, [`workspaces/${String(req.params.id)}`]);
    const row = r.rows[0];
    if (!row || !row.data.example || row.data.deletedAt) throw new AccessError(404, 'not_found');
    return { id: row.id, data: { ...row.data, _access: 'example' } };
  });

  // Copies a sample (its records too) into a new private demo.
  app.post('/api/admin/demo', async (req) => {
    need(req);
    const b = req.body || {};
    const from = String(b.from || '');
    const name = String(b.name || '').trim().slice(0, 80);
    if (!name) bad('bad_name');
    const src = (await q(`select data from docs where path=$1`, [`workspaces/${from}`])).rows[0]?.data;
    // Any public sample, or a hidden template sample (seed/samples.json, e.g. a real-estate office in Kish).
    if (!src || !src.example || (src.unlisted && !src.template)) bad('bad_sample');
    const look = cleanBrand({ logo: b.logo ?? '', brandColor: b.brandColor ?? '' });
    const id = 'd' + newId(16);
    const { template, ...base } = src;
    const ws = { ...base, name, unlisted: true, demoFor: name, createdAt: Date.now(), logo: look.logo, brandColor: look.brandColor };
    if (!ws.plan || ws.plan === 'basic') ws.plan = 'vip'; // a demo shows everything the panel can do
    delete ws.page;
    const client = await pool.connect();
    try {
      await client.query('begin');
      const t = Date.now();
      await client.query('insert into docs(path,parent,id,data,updated_at) values($1,$2,$3,$4,$5)', [`workspaces/${id}`, 'workspaces', id, ws, t]);
      await client.query(
        `insert into docs(path,parent,id,data,updated_at)
         select 'workspaces/'||$1||substr(path, length($2)+1), 'workspaces/'||$1||substr(parent, length($2)+1), id, data, $3
         from docs where path like $2||'/%'`,
        [id, `workspaces/${from}`, t],
      );
      await client.query('commit');
    } catch (e) {
      await client.query('rollback');
      throw e;
    } finally {
      client.release();
    }
    bus.emit('change', 'workspaces');
    await adminLog(req.user, 'demo_create', id, { from, name });
    return { id, link: `/d/${id}` };
  });

  // Removes a private demo and its records.
  app.delete('/api/admin/demo', async (req) => {
    // Template samples are reloaded from the seed file; only demos made here are removed.
    need(req);
    const id = String(req.query.id || '');
    if (!DEMO_ID.test(id)) bad('bad_id');
    const row = (await q(`select data from docs where path=$1`, [`workspaces/${id}`])).rows[0];
    if (!row || !row.data.unlisted || row.data.template) throw new AccessError(404, 'not_found');
    await q(`delete from docs where path=$1 or path like $2`, [`workspaces/${id}`, `workspaces/${id}/%`]);
    bus.emit('change', 'workspaces');
    await adminLog(req.user, 'demo_delete', id);
    return { ok: true };
  });
}
