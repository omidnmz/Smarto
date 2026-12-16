// Numbered migrations and the retention job, each in its own schema of the test database.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import pg from 'pg';

const DB = process.env.TEST_DATABASE_URL;
const SCHEMA = 'db_test';
let db, mig, ret;

before(async () => {
  if (!DB) return;
  const c = new pg.Client({ connectionString: DB });
  await c.connect();
  await c.query(`drop schema if exists ${SCHEMA} cascade; create schema ${SCHEMA}`);
  await c.end();
  process.env.DATABASE_URL = DB + (DB.includes('?') ? '&' : '?') + `options=${encodeURIComponent(`-c search_path=${SCHEMA}`)}`;
  db = await import('../server/db.js');
  mig = await import('../server/migrate.js');
  ret = await import('../server/retention.js');
});
after(async () => { await db?.pool.end(); });

const quiet = { info() {} };

test('migrations run once, in order, and a failing one changes nothing', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mig-'));
  fs.writeFileSync(path.join(dir, '001_a.sql'), 'create table t1 (x int); insert into t1 values (1);');
  fs.writeFileSync(path.join(dir, '002_b.sql'), 'create table t2 (x int); insert into nope values (1);');
  await assert.rejects(mig.migrate(quiet, dir), /002_b\.sql failed/);
  const has = async (t) => (await db.q(`select to_regclass($1) as r`, [`${SCHEMA}.${t}`])).rows[0].r !== null;
  assert.equal(await has('t1'), true);
  assert.equal(await has('t2'), false);
  fs.writeFileSync(path.join(dir, '002_b.sql'), 'create table t2 (x int);');
  await mig.migrate(quiet, dir);
  await mig.migrate(quiet, dir);
  assert.deepEqual((await db.q('select id from schema_migrations order by id')).rows.map((r) => r.id), [1, 2]);
  assert.equal((await db.q('select count(*)::int as n from t1')).rows[0].n, 1);
  fs.writeFileSync(path.join(dir, '002_c.sql'), 'select 1;');
  await assert.rejects(mig.migrate(quiet, dir), /same number/);
  await db.q('drop table schema_migrations, t1, t2');
});

test('the real migrations build the schema, and old data is erased on time', { skip: !DB && 'TEST_DATABASE_URL not set' }, async () => {
  await db.migrate(quiet);
  await db.migrate(quiet);
  assert.deepEqual((await db.q('select id from schema_migrations order by id')).rows.map((r) => r.id), mig.listMigrations().map((m) => m.id));
  const now = Date.now(), DAY = 864e5;
  const doc = (p, parent, id, data) => db.q('insert into docs(path,parent,id,data,updated_at) values($1,$2,$3,$4,$5)', [p, parent, id, data, now]);
  // An old deleted business, a recently deleted one, and a live one.
  await doc('workspaces/old', 'workspaces', 'old', { name: 'قدیمی', deletedAt: now - 91 * DAY });
  await doc('workspaces/old/rsales/s1', 'workspaces/old/rsales', 's1', { amount: 1 });
  await doc('workspaces/recent', 'workspaces', 'recent', { name: 'تازه', deletedAt: now - 10 * DAY });
  await doc('workspaces/recent/rsales/s1', 'workspaces/recent/rsales', 's1', { amount: 1 });
  await doc('workspaces/live', 'workspaces', 'live', { name: 'فعال' });
  const hist = (ws, at) => db.q(`insert into history(ws_id,col,doc_id,op,at) values($1,'rsales','s1','add',$2)`, [ws, at]);
  await hist('old', now - DAY);
  await hist('live', now - 400 * DAY);
  await hist('live', now - DAY);
  await db.q(`insert into users(id,phone,created_at) values('u1','09120000009',$1)`, [now]);
  await db.q(`insert into sessions(token_hash,user_id,expires_at) values('a','u1',$1),('b','u1',$2)`, [now - 1, now + DAY]);
  await db.q(`insert into events(at,name) values($1,'login'),($2,'login')`, [now - 800 * DAY, now]);

  const r = await ret.runRetention(now);
  assert.deepEqual(r, { businesses: 1, history: 1, sessions: 1, otps: 0, usage: 1 });
  const paths = (await db.q('select path from docs order by path')).rows.map((x) => x.path);
  assert.deepEqual(paths, ['workspaces/live', 'workspaces/recent', 'workspaces/recent/rsales/s1']);
  assert.deepEqual((await db.q('select ws_id from history')).rows.map((x) => x.ws_id), ['live']);
  assert.deepEqual(await ret.runRetention(now), { businesses: 0, history: 0, sessions: 0, otps: 0, usage: 0 });
});
