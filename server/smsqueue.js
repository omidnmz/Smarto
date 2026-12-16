import { q, pool } from './db.js';

// Customer-club SMS go through a queue: the request only records them, and a worker sends them
// in the background, trying again a few times when Kavenegar is down or slow. A send that a
// person started is therefore never lost to one failed call, and a big send does not hold the
// request open. With several copies of the server, each message is still sent once (rows are
// taken with SKIP LOCKED).

const BATCH = 20;
const RETRY_MS = [60e3, 5 * 60e3, 30 * 60e3]; // after the 1st, 2nd and 3rd failure
const TIMEOUT_MS = 15e3;
const base = () => process.env.KAVENEGAR_BASE || 'https://api.kavenegar.com';

export async function migrateSmsQueue() {
  await q(`create table if not exists sms_queue (
    id bigserial primary key,
    log_path text not null,
    receptors jsonb not null,
    message text not null,
    tries int not null default 0,
    next_at bigint not null,
    status text not null default 'queued',
    error text,
    created_at bigint not null
  )`);
  await q(`create index if not exists sms_queue_due on sms_queue(next_at) where status='queued'`);
}

async function kavenegar(receptors, message) {
  const url = `${base()}/v1/${encodeURIComponent(process.env.KAVENEGAR_API_KEY)}/sms/send.json`;
  const body = new URLSearchParams({ receptor: receptors.join(','), message, sender: process.env.KAVENEGAR_SENDER });
  const res = await fetch(url, { method: 'POST', body, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error('sms_failed:' + res.status + ' ' + (await res.text().catch(() => '')).slice(0, 200));
}

// Puts the messages of one send (one smslog record) in the queue. Each item is {to: [phones], text}.
// Pass the client of an open transaction to queue them together with the log record.
export async function enqueue(logPath, items, client = pool) {
  const t = Date.now();
  for (const it of items) {
    await client.query('insert into sms_queue(log_path,receptors,message,next_at,created_at) values($1,$2,$3,$4,$4)',
      [logPath, JSON.stringify(it.to), it.text, t]);
  }
  if (client === pool) kick();
}

// When nothing of a send is left in the queue, its smslog record gets its final status.
async function settle(logPath, onChange) {
  const r = await q(`select status, jsonb_array_length(receptors) as n, error from sms_queue where log_path=$1`, [logPath]);
  if (!r.rows.length || r.rows.some((x) => x.status === 'queued')) return;
  const failed = r.rows.filter((x) => x.status === 'failed');
  const failedCount = failed.reduce((a, x) => a + Number(x.n), 0);
  const status = !failed.length ? 'فرستاده شد' : failed.length === r.rows.length ? 'خطا' : 'بخشی فرستاده شد';
  const patch = { status, failed: failedCount, error: failed[0]?.error || '' };
  await q(`update docs set data = data || $2::jsonb, updated_at=$3 where path=$1`, [logPath, JSON.stringify(patch), Date.now()]);
  await q('delete from sms_queue where log_path=$1', [logPath]);
  onChange?.(logPath.split('/').slice(0, -1).join('/'));
}

// Sends what is due. Returns how many messages it tried.
export async function runOnce({ log, onChange } = {}) {
  const c = await pool.connect();
  let rows;
  const done = [];
  try {
    await c.query('begin');
    rows = (await c.query(
      `select * from sms_queue where status='queued' and next_at<=$1 order by id limit ${BATCH} for update skip locked`, [Date.now()],
    )).rows;
    for (const m of rows) {
      try {
        await kavenegar(m.receptors, m.message);
        await c.query(`update sms_queue set status='sent', tries=tries+1 where id=$1`, [m.id]);
      } catch (e) {
        const tries = m.tries + 1;
        const err = String(e.message || e).slice(0, 200);
        log?.warn({ id: m.id, tries, err }, 'customer sms send failed');
        if (tries > RETRY_MS.length) await c.query(`update sms_queue set status='failed', tries=$2, error=$3 where id=$1`, [m.id, tries, err]);
        else await c.query(`update sms_queue set tries=$2, error=$3, next_at=$4 where id=$1`, [m.id, tries, err, Date.now() + RETRY_MS[tries - 1]]);
      }
      done.push(m.log_path);
    }
    await c.query('commit');
  } catch (e) {
    await c.query('rollback').catch(() => {});
    throw e;
  } finally {
    c.release();
  }
  for (const p of new Set(done)) await settle(p, onChange);
  return rows.length;
}

let timer = null;
let running = false;
let opts = {};
async function loop() {
  if (running) return;
  running = true;
  try {
    while ((await runOnce(opts)) === BATCH);
  } catch (e) {
    opts.log?.error({ err: String(e.message || e) }, 'sms queue failed');
  } finally {
    running = false;
  }
}
export const kick = () => { if (timer) setImmediate(loop); };

// Starts the background worker; it also wakes right away when something is queued.
export function startSmsWorker(o = {}) {
  opts = o;
  if (!timer) timer = setInterval(loop, 5000);
  timer.unref?.();
  setImmediate(loop);
}
export function stopSmsWorker() {
  clearInterval(timer);
  timer = null;
}
