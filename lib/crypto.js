import crypto from 'crypto';
// AES-256-GCM untuk data pribadi tamu. Format simpan: enc:v1:base64(iv[12] + tag[16] + ciphertext)
const key = () => {
  const k = process.env.ENC_KEY || '';
  if (k.length !== 64) throw new Error('ENC_KEY harus 64 karakter hex (32 byte). Cek .env.local');
  return Buffer.from(k, 'hex');
};
export function enc(text) {
  if (text == null || text === '') return text;
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', key(), iv);
  const ct = Buffer.concat([c.update(String(text), 'utf8'), c.final()]);
  return 'enc:v1:' + Buffer.concat([iv, c.getAuthTag(), ct]).toString('base64');
}
export function dec(v) {
  if (typeof v !== 'string' || !v.startsWith('enc:v1:')) return v;
  try {
    const b = Buffer.from(v.slice(7), 'base64');
    const d = crypto.createDecipheriv('aes-256-gcm', key(), b.subarray(0, 12));
    d.setAuthTag(b.subarray(12, 28));
    return Buffer.concat([d.update(b.subarray(28)), d.final()]).toString('utf8');
  } catch { return '[tidak terbaca]'; }
}
// Blind index: agar telepon bisa dicari/dihitung tanpa menyimpan teks aslinya
export const blind = (t) => crypto.createHmac('sha256', key()).update('idx:' + String(t).replace(/\D/g, '')).digest('hex');
