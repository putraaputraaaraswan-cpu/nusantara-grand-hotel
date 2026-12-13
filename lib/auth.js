import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { one } from './db';

const SECRET = process.env.SESSION_SECRET || 'hotel-secret';
export const hashPassword = (p) => bcrypt.hash(String(p), 10);
export const cekPassword = (p, hash) => bcrypt.compare(String(p), String(hash));
const sign = (v) => crypto.createHmac('sha256', SECRET).update(v).digest('hex');

export function setSession(u) {
  cookies().set('sess', `${u.id}.${u.role}.${sign(u.id + '.' + u.role)}`, { httpOnly: true, path: '/', maxAge: 60 * 60 * 12 });
}
export function clearSession() { cookies().delete('sess'); }
export function getSession() {
  const c = cookies().get('sess')?.value;
  if (!c) return null;
  const [id, role, sig] = c.split('.');
  if (sign(id + '.' + role) !== sig) return null;
  return { id: +id, role };
}
export async function requireRole(role) {
  const s = getSession();
  if (!s || s.role !== role) redirect('/login');
  const u = await one("SELECT id,nama,username,role FROM users WHERE id=? AND status='aktif'", [s.id]);
  if (!u || u.role !== role) redirect('/login');
  return u;
}
