import pg from 'pg';

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('DATABASE_URL is not set');
  process.exit(1);
}

export const pool = new pg.Pool({
  connectionString: url,
  ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
  max: Number(process.env.DATABASE_POOL || 10),
});

export const q = (text, params) => pool.query(text, params);

// The schema lives in numbered files in server/migrations (see migrate.js).
export { migrate } from './migrate.js';
