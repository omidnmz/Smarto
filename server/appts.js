import { q } from './db.js';
import { AccessError } from './access.js';

// One specialist cannot have two appointments at the same time. Each service may say how long it
// takes (dur, in minutes); otherwise an appointment is counted as 30 minutes. Cancelled and no-show
// appointments do not block the time. The front desk can still double-book on purpose with force.

const OFF = new Set(['لغو', 'نیامد']);
const DEFAULT_MIN = 30;
const num = (v) => Number(v) || 0;
const minutes = (t) => {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(t || ''));
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
};

async function durations(wsId, ids) {
  if (!ids.length) return {};
  const r = await q('select id, data from docs where parent=$1 and id = any($2)', [`workspaces/${wsId}/services`, ids]);
  return Object.fromEntries(r.rows.map((x) => [x.id, Math.min(12 * 60, Math.max(5, num(x.data.dur) || DEFAULT_MIN))]));
}

// Finds an active appointment of the same specialist that overlaps `a`, other than `selfId`.
export async function clashOf(wsId, a, selfId = '') {
  if (!a.staff || OFF.has(a.status) || !/^\d{4}-\d{2}-\d{2}$/.test(String(a.date || ''))) return null;
  const start = minutes(a.time);
  if (start === null) return null;
  const r = await q(
    `select id, data from docs where parent=$1 and data->>'date'=$2 and data->>'staff'=$3 and id<>$4`,
    [`workspaces/${wsId}/appointments`, a.date, String(a.staff), selfId],
  );
  const others = r.rows.filter((x) => !OFF.has(x.data.status) && minutes(x.data.time) !== null);
  if (!others.length) return null;
  const dur = await durations(wsId, [...new Set([a.serviceId, ...others.map((x) => x.data.serviceId)].filter(Boolean).map(String))]);
  const end = start + (dur[a.serviceId] || DEFAULT_MIN);
  for (const x of others) {
    const s = minutes(x.data.time);
    const e = s + (dur[x.data.serviceId] || DEFAULT_MIN);
    if (s < end && start < e) return { time: x.data.time, client: String(x.data.clientName || '') };
  }
  return null;
}

export async function beforeWrite(p, op, data) {
  if (p.col !== 'appointments' || !data || op === 'delete') return data;
  const { force, ...rest } = data;
  if (force === true) return rest;
  let merged = rest;
  let selfId = '';
  if (op !== 'add') {
    // Only a change of time, person, service or status can make a new clash.
    if (!['date', 'time', 'staff', 'serviceId', 'status'].some((k) => k in rest)) return rest;
    selfId = p.segs[p.segs.length - 1];
    const cur = (await q('select data from docs where path=$1', [p.segs.join('/')])).rows[0]?.data || {};
    merged = op === 'set' ? rest : { ...cur, ...rest };
  }
  const clash = await clashOf(p.wsId, merged, selfId);
  if (clash) {
    const e = new AccessError(409, 'slot_taken');
    e.info = clash;
    throw e;
  }
  return rest;
}
