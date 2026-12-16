import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pool } from './db.js';

// Database changes are numbered SQL files in server/migrations: 001_base.sql, 002_….sql and so on.
// At start the server applies, in order, each file it has not applied before, each in its own
// transaction, and records it in schema_migrations. A file that fails stops the start and is
// rolled back, so the database is never left half-changed. An advisory lock makes a second
// copy of the server wait while the first one migrates.
//
// To change the schema: add the next number with the SQL. Never edit a file that is already on
// the live server; write a new one instead.
const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'migrations');
const LOCK = 7311001; // any fixed number, the same in every copy of the server

export function listMigrations(dir = DIR) {
  return fs.readdirSync(dir)
    .filter((f) => /^\d{3}_[a-z0-9_]+\.sql$/.test(f))
    .sort()
    .map((f) => ({ id: Number(f.slice(0, 3)), name: f, sql: fs.readFileSync(path.join(dir, f), 'utf8') }));
}

export async function migrate(log = console, dir = DIR) {
  const list = listMigrations(dir);
  const ids = list.map((m) => m.id);
  if (new Set(ids).size !== ids.length) throw new Error('two migrations have the same number');
  const c = await pool.connect();
  try {
    await c.query('select pg_advisory_lock($1)', [LOCK]);
    await c.query(`create table if not exists schema_migrations (
      id int primary key, name text not null, applied_at bigint not null)`);
    const done = new Set((await c.query('select id from schema_migrations')).rows.map((r) => r.id));
    for (const m of list) {
      if (done.has(m.id)) continue;
      try {
        await c.query('begin');
        await c.query(m.sql);
        await c.query('insert into schema_migrations(id, name, applied_at) values ($1, $2, $3)', [m.id, m.name, Date.now()]);
        await c.query('commit');
        log.info?.(`migration applied: ${m.name}`);
      } catch (e) {
        await c.query('rollback').catch(() => {});
        throw new Error(`migration ${m.name} failed: ${e.message}`);
      }
    }
  } finally {
    await c.query('select pg_advisory_unlock($1)', [LOCK]).catch(() => {});
    c.release();
  }
}
