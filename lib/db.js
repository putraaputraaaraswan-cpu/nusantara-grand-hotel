import mysql from 'mysql2/promise';
import { dec } from './crypto';
const g = globalThis;
export const pool = g._hotelPool || (g._hotelPool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'hotel_db',
  dateStrings: true,
  connectionLimit: 10,
}));
const PII = ['nama_tamu', 'email', 'telepon'];
function buka(rows) {
  if (!Array.isArray(rows)) return rows;
  for (const r of rows) if (r && typeof r === 'object') for (const f of PII) if (typeof r[f] === 'string') r[f] = dec(r[f]);
  return rows;
}
export async function q(sql, p = []) { const [r] = await pool.query(sql, p); return buka(r); }
export async function one(sql, p = []) { return (await q(sql, p))[0]; }
