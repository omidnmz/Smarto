import { q } from './db.js';
import { isAdmin, wsAccess, AccessError } from './access.js';

// Usage numbers for the pilot: sign-ups, new businesses, first records, and which businesses and
// people come back each week. Only counts and ids are kept, never what was written.
//
// events:   one row per thing that happened (signup, login, ws_created, first_record, staff_active).
//           Rows with a key are written once only, e.g. the first record of a collection in a business.
// activity: one row per business, day and person, with how many writes they made that day.

export async function migrateMetrics() {
  await q(`
create table if not exists events (
  id bigserial primary key,
  at bigint not null,
  name text not null,
  uid text,
  ws_id text,
  props jsonb,
  key text unique
);
create index if not exists events_name_at_idx on events(name, at);
create table if not exists activity (
  ws_id text not null,
  day int not null,
  uid text not null,
  writes int not null default 0,
  primary key (ws_id, day, uid)
);
create index if not exists activity_day_idx on activity(day);
`);
}

// Days are counted in Tehran time, so a café's late evening falls on the right day.
const TEHRAN = 3.5 * 3600000;
export const dayOf = (t = Date.now()) => Math.floor((t + TEHRAN) / 864e5);
// Noon UTC of that Tehran day, so the date shows the same in any time zone.
const dayStart = (d) => d * 864e5 + 432e5;

// Never lets a failure here break the request that caused it.
export async function track(name, { uid = null, ws = null, props = null, key = null } = {}) {
  try {
    await q('insert into events(at,name,uid,ws_id,props,key) values($1,$2,$3,$4,$5,$6) on conflict (key) do nothing',
      [Date.now(), name, uid, ws, props, key]);
  } catch (e) {
    console.error('metrics', e.message);
  }
}

// Called after every successful write to a business by a signed-in person.
// Samples and the platform admin's own edits are left out.
export async function touch(ctx, p, op) {
  try {
    if (!p.wsId || !ctx.user || isAdmin(ctx.user)) return;
    const a = await wsAccess(ctx, p.wsId);
    if (!a.ws || a.ws.example) return;
    const uid = ctx.user.id;
    await q(`insert into activity(ws_id,day,uid,writes) values($1,$2,$3,1)
             on conflict (ws_id,day,uid) do update set writes=activity.writes+1`, [p.wsId, dayOf(), uid]);
    if (!a.owner) await track('staff_active', { uid, ws: p.wsId, props: { role: a.role }, key: `staff_active:${p.wsId}:${uid}` });
    if (p.col && op === 'add') await track('first_record', { uid, ws: p.wsId, props: { col: p.col }, key: `first:${p.wsId}:${p.col}` });
  } catch (e) {
    console.error('metrics', e.message);
  }
}

// Collections that are setup rather than daily use: a first row in them does not count as using the panel.
const SETUP = new Set(['people', 'menu', 'products', 'services', 'items', 'stock', 'inventory', 'gold', 'units', 'members', 'notices', 'tasks']);

export function metricsRoutes(app) {
  app.get('/api/admin/metrics', async (req) => {
    if (!req.user) throw new AccessError(401, 'login_required');
    if (!isAdmin(req.user)) throw new AccessError(403, 'permission_denied');
    const days = Math.min(365, Math.max(7, Number(req.query?.days) || 30));
    const since = Date.now() - days * 864e5;
    const today = dayOf();

    const [signups, wsMade, firsts, wss, act, people] = await Promise.all([
      q(`select uid from events where name='signup' and at>=$1`, [since]),
      q(`select uid, ws_id, at from events where name='ws_created'`),
      q(`select ws_id, props->>'col' as col, at from events where name='first_record'`),
      q(`select id, data from docs where parent='workspaces' and coalesce((data->>'example')::boolean,false)=false`),
      q(`select ws_id, day, uid, writes from activity where day>=$1`, [today - 8 * 7 + 1]),
      q(`select split_part(parent,'/',2) as ws, data->>'uid' as uid, data->>'phone' as phone from docs where parent like 'workspaces/%/people'`),
    ]);

    // Funnel for the accounts that signed up in the window.
    const newUids = new Set(signups.rows.map((r) => r.uid));
    const wsOfUid = new Map();
    const createdAt = new Map();
    for (const r of wsMade.rows) {
      createdAt.set(r.ws_id, Number(r.at));
      if (newUids.has(r.uid)) (wsOfUid.get(r.uid) || wsOfUid.set(r.uid, new Set()).get(r.uid)).add(r.ws_id);
    }
    const usedWs = new Set(firsts.rows.filter((r) => !SETUP.has(r.col)).map((r) => r.ws_id));
    const activeDays = new Map(); // ws -> Set(day)
    for (const r of act.rows) (activeDays.get(r.ws_id) || activeDays.set(r.ws_id, new Set()).get(r.ws_id)).add(r.day);
    const cameBack = (ws) => {
      const c = createdAt.get(ws);
      if (!c) return false;
      const d0 = dayOf(c);
      return [...(activeDays.get(ws) || [])].some((d) => d >= d0 + 7);
    };
    const made = [...wsOfUid.keys()];
    const funnel = {
      signups: newUids.size,
      madeBusiness: made.length,
      firstRecord: made.filter((u) => [...wsOfUid.get(u)].some((w) => usedWs.has(w))).length,
      secondWeek: made.filter((u) => [...wsOfUid.get(u)].some(cameBack)).length,
    };

    // The last 8 weeks, newest first: businesses with any use, with 3 or more days of use, and people.
    const weeks = [];
    for (let i = 0; i < 8; i++) {
      const hi = today - i * 7;
      const lo = hi - 6;
      const rows = act.rows.filter((r) => r.day >= lo && r.day <= hi);
      const perWs = new Map();
      for (const r of rows) (perWs.get(r.ws_id) || perWs.set(r.ws_id, new Set()).get(r.ws_id)).add(r.day);
      weeks.push({
        from: dayStart(lo), to: dayStart(hi),
        businesses: perWs.size,
        regular: [...perWs.values()].filter((s) => s.size >= 3).length,
        people: new Set(rows.map((r) => r.uid)).size,
      });
    }

    // Staff: people added with a phone, how many joined with an account, how many used it this week.
    const real = new Set(wss.rows.map((w) => w.id));
    const lastWeek = new Set(act.rows.filter((r) => r.day > today - 7).map((r) => `${r.ws_id}:${r.uid}`));
    const staff = { added: 0, joined: 0, activeWeek: 0 };
    for (const p of people.rows) {
      if (!real.has(p.ws) || !p.phone) continue;
      staff.added++;
      if (p.uid) {
        staff.joined++;
        if (lastWeek.has(`${p.ws}:${p.uid}`)) staff.activeWeek++;
      }
    }

    // Each business, most recently used first.
    const businesses = wss.rows.map((w) => {
      const rows = act.rows.filter((r) => r.ws_id === w.id);
      const d7 = new Set(rows.filter((r) => r.day > today - 7).map((r) => r.day)).size;
      const d28 = new Set(rows.filter((r) => r.day > today - 28).map((r) => r.day)).size;
      const last = rows.reduce((m, r) => Math.max(m, r.day), -1);
      return {
        id: w.id, name: w.data.name || '', type: w.data.type || '', typeLabel: w.data.typeLabel || '',
        createdAt: Number(w.data.createdAt) || createdAt.get(w.id) || null,
        days7: d7, days28: d28,
        people28: new Set(rows.filter((r) => r.day > today - 28).map((r) => r.uid)).size,
        writes28: rows.filter((r) => r.day > today - 28).reduce((s, r) => s + r.writes, 0),
        lastActive: last >= 0 ? dayStart(last) : null,
        used: usedWs.has(w.id),
      };
    }).sort((a, b) => (b.lastActive || 0) - (a.lastActive || 0) || (b.createdAt || 0) - (a.createdAt || 0));

    return { days, funnel, weeks, staff, businesses };
  });
}
