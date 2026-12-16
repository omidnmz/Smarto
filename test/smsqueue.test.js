// The customer-club SMS queue against a fake Kavenegar, in its own schema of the test database.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import pg from 'pg';

const DB = process.env.TEST_DATABASE_URL;
const SCHEMA = 'smsq_test';
let fake, calls = [], db, queue;
const down = new Set(); // phones the fake service refuses

before(async () => {
  if (!DB) return;
  const c = new pg.Client({ connectionString: DB });
  await c.connect();
  await c.query(`drop schema if exists ${SCHEMA} cascade; create schema ${SCHEMA}`);
  await c.end();
  fake = http.createServer((req, res) => {
    let body = '';
    req.on('data', (d) => { body += d; });
    req.on('end', () => {
      const p = new URLSearchParams(body);
      calls.push({ url: req.url, to: p.get('receptor'), text: p.get('message'), sender: p.get('sender') });
      const bad = p.get('receptor').split(',').some((x) => down.has(x));
      res.writeHead(bad ? 500 : 200, { 'content-type': 'application/json' }).end('{}');
    });
  });
  await new Promise((r) => fake.listen(0, '127.0.0.1', r));
  Object.assign(process.env, {
    DATABASE_URL: DB + (DB.includes('?') ? '&' : '?') + `options=${encodeURIComponent(`-c search_path=${SCHEMA}`)}`,
    KAVENEGAR_API_KEY: 'k', KAVENEGAR_SENDER: '1000', KAVENEGAR_BASE: `http://127.0.0.1:${fake.address().port}`,
  });
  db = await import('../server/db.js');
  queue = await import('../server/smsqueue.js');
  await db.migrate();
  await queue.migrateSmsQueue();
});
after(async () => {
  fake?.close();
  await db?.pool.end();
});

const logDoc = async (id) => {
  const path = `workspaces/w1/smslog/${id}`;
  await db.q('insert into docs(path,parent,id,data,updated_at) values($1,$2,$3,$4,$5)', [path, 'workspaces/w1/smslog', id, { status: 'در صف', count: 2 }, Date.now()]);
  return path;
};
const statusOf = async (path) => (await db.q('select data from docs where path=$1', [path])).rows[0].data;
const due = () => db.q('update sms_queue set next_at=0');

test('queued SMS are sent, retried when the service fails, and the log gets the outcome', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const changed = [];
  const opts = { onChange: (p) => changed.push(p) };
  // All sent.
  const a = await logDoc('a');
  await queue.enqueue(a, [{ to: ['09121110001'], text: 'سلام سارا' }, { to: ['09121110002'], text: 'سلام علی' }]);
  assert.equal(await queue.runOnce(opts), 2);
  assert.deepEqual(calls.map((x) => [x.to, x.text, x.sender, x.url]), [
    ['09121110001', 'سلام سارا', '1000', '/v1/k/sms/send.json'],
    ['09121110002', 'سلام علی', '1000', '/v1/k/sms/send.json'],
  ]);
  assert.equal((await statusOf(a)).status, 'فرستاده شد');
  assert.deepEqual(changed, ['workspaces/w1/smslog']);
  assert.equal((await db.q('select count(*)::int as n from sms_queue')).rows[0].n, 0);

  // One message keeps failing: it is tried four times, then the send is marked partly sent.
  down.add('09121110004');
  const b = await logDoc('b');
  await queue.enqueue(b, [{ to: ['09121110003'], text: 'x' }, { to: ['09121110004'], text: 'y' }]);
  calls = [];
  await queue.runOnce(opts);
  assert.equal(calls.length, 2);
  assert.equal((await statusOf(b)).status, 'در صف');
  // Not due yet: nothing is tried again right away.
  assert.equal(await queue.runOnce(opts), 0);
  for (let i = 0; i < 3; i++) { await due(); assert.equal(await queue.runOnce(opts), 1); }
  assert.equal(calls.length, 5);
  const fb = await statusOf(b);
  assert.equal(fb.status, 'بخشی فرستاده شد');
  assert.equal(fb.failed, 1);
  assert.match(fb.error, /sms_failed:500/);

  // A service that comes back in time sends the message on a later try.
  down.add('09121110005');
  const c = await logDoc('c');
  await queue.enqueue(c, [{ to: ['09121110005'], text: 'z' }]);
  await queue.runOnce(opts);
  down.delete('09121110005');
  await due();
  await queue.runOnce(opts);
  assert.equal((await statusOf(c)).status, 'فرستاده شد');

  // Everything failing is an error, which does not count against the monthly allowance.
  const d = await logDoc('d');
  await queue.enqueue(d, [{ to: ['09121110004'], text: 'w' }]);
  for (let i = 0; i < 4; i++) { await due(); await queue.runOnce(opts); }
  assert.equal((await statusOf(d)).status, 'خطا');
});
