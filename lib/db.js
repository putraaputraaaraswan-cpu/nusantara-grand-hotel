import { neon } from '@neondatabase/serverless';
import { dec } from './crypto';

const g = globalThis;
const client = g._hotelSql || (g._hotelSql = neon(process.env.DATABASE_URL, { fullResults: true }));

const PII = ['nama_tamu', 'email', 'telepon'];

// Date -> string seperti dateStrings milik MySQL
function tgl(v) {
  if (!(v instanceof Date)) return v;
  const p = (n) => String(n).padStart(2, '0');
  const d = `${v.getFullYear()}-${p(v.getMonth() + 1)}-${p(v.getDate())}`;
  const t = `${p(v.getHours())}:${p(v.getMinutes())}:${p(v.getSeconds())}`;
  return t === '00:00:00' ? d : `${d} ${t}`;
}

function buka(rows) {
  if (!Array.isArray(rows)) return rows;
  for (const r of rows) {
    if (!r || typeof r !== 'object') continue;
    for (const k of Object.keys(r)) {
      r[k] = tgl(r[k]);
      if (PII.includes(k) && typeof r[k] === 'string') r[k] = dec(r[k]);
    }
  }
  return rows;
}

// Ubah sintaks MySQL yang umum jadi Postgres
function konversi(sql) {
  let i = 0;
  return sql
    .replace(/`/g, '')
    .replace(/ON DUPLICATE KEY UPDATE\s+v\s*=\s*VALUES\(\s*v\s*\)/gi, 'ON CONFLICT (k) DO UPDATE SET v = EXCLUDED.v')
    .replace(/\bIFNULL\(/gi, 'COALESCE(')
    .replace(/\bCURDATE\(\)/gi, 'CURRENT_DATE')
    .replace(/\?/g, () => `$${++i}`);
}

async function run(sql, p = []) {
  let text = konversi(sql);
  const ins = /^\s*insert\s+into\s+(booking|pembayaran|users|kamar)\b/i.test(text) && !/returning/i.test(text);
  if (ins) text += ' RETURNING id';
  const r = await client.query(text, p);
  const rows = Array.isArray(r.rows) ? r.rows : [];
  rows.insertId = ins && rows[0] ? rows[0].id : 0;
  rows.affectedRows = r.rowCount || 0;
  rows.isSelect = r.command === 'SELECT';
  return rows;
}

export async function q(sql, p = []) { return buka(await run(sql, p)); }
export async function one(sql, p = []) { return (await q(sql, p))[0]; }

// kompatibilitas untuk kode lama yang memakai pool.query (hasil: [rows] atau [{insertId, affectedRows}])
export const pool = {
  async query(sql, p = []) {
    const rows = await run(sql, p);
    if (rows.isSelect) return [rows, []];
    return [{ insertId: rows.insertId, affectedRows: rows.affectedRows }, []];
  },
};