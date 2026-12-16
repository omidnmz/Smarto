import { pool } from './db.js';

// How long data is kept. The privacy page and README say the same; change them together.
export const KEEP = {
  deletedBusinessDays: 90, // a deleted business can be brought back by the admin for this long, then it is erased
  historyDays: 365, // the change history (and the deleted records kept in it)
  usageDays: 730, // pilot usage numbers (events, daily activity) and the admin's action log
  loginCodeDays: 1, // login codes, after they expire
};
const DAY = 864e5;
const LOCK = 7311002;

// Erases what is past its time. Safe to run often and from several copies of the server at
// once: only one of them does the work at a time. Returns how much it erased.
export async function runRetention(now = Date.now()) {
  const c = await pool.connect();
  const out = { businesses: 0, history: 0, sessions: 0, otps: 0, usage: 0 };
  try {
    if (!(await c.query('select pg_try_advisory_lock($1) as ok', [LOCK])).rows[0].ok) return null;
    try {
      // Businesses deleted by their owner (kept as deleted, see store.remove) for long enough.
      const old = (await c.query(
        `select id from docs where parent='workspaces' and (data->>'deletedAt') ~ '^[0-9]+$' and (data->>'deletedAt')::bigint < $1`,
        [now - KEEP.deletedBusinessDays * DAY],
      )).rows.map((r) => r.id);
      for (const id of old) {
        await c.query('begin');
        await c.query(`delete from docs where path=$1 or parent=$1 or parent like $2`, [`workspaces/${id}`, `workspaces/${id}/%`]);
        await c.query('delete from history where ws_id=$1', [id]);
        await c.query('delete from counters where ws_id=$1', [id]);
        await c.query('delete from activity where ws_id=$1', [id]);
        await c.query('delete from invites where ws_id=$1', [id]);
        await c.query('commit');
        out.businesses++;
      }
      out.history = (await c.query('delete from history where at < $1', [now - KEEP.historyDays * DAY])).rowCount;
      out.sessions = (await c.query('delete from sessions where expires_at < $1', [now])).rowCount;
      out.otps = (await c.query('delete from otps where expires_at < $1', [now - KEEP.loginCodeDays * DAY])).rowCount;
      const usage = now - KEEP.usageDays * DAY;
      out.usage = (await c.query('delete from events where at < $1', [usage])).rowCount
        + (await c.query('delete from activity where day < $1', [Math.floor(usage / DAY)])).rowCount
        + (await c.query('delete from admin_log where at < $1', [usage])).rowCount;
    } catch (e) {
      await c.query('rollback').catch(() => {});
      throw e;
    } finally {
      await c.query('select pg_advisory_unlock($1)', [LOCK]).catch(() => {});
    }
  } finally {
    c.release();
  }
  return out;
}
