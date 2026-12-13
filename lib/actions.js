'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { q, one } from './db';
import { hashPassword, cekPassword, setSession, clearSession, requireRole } from './auth';
import { enc as encrypt, blind } from './crypto';
import { hitungMalam, kode, hariIni, SQL_STOK } from './util';

const S = (fd, k) => String(fd.get(k) ?? '').trim();
const N = (fd, k) => parseInt(fd.get(k) || '0', 10) || 0;
const enc = (s) => encodeURIComponent(s);

/* ---------- Auth ---------- */
export async function login(fd) {
  const u = await one("SELECT id,role,password FROM users WHERE username=? AND status='aktif'", [S(fd, 'username')]);
  if (!u || !(await cekPassword(S(fd, 'password'), u.password))) redirect('/login?err=1');
  setSession(u);
  redirect(`/${u.role}/dashboard`);
}
export async function logout() { clearSession(); redirect('/login'); }

/* ---------- Pelanggan ---------- */
export async function buatBooking(fd) {
  const kamarId = N(fd, 'kamar_id'), ci = S(fd, 'checkin'), co = S(fd, 'checkout'), tamu = N(fd, 'jumlah_tamu');
  const back = `/booking/${kamarId}?checkin=${ci}&checkout=${co}`;
  const k = await one("SELECT * FROM kamar WHERE id=? AND status='aktif'", [kamarId]);
  if (!k) redirect('/kamar');
  if (!S(fd, 'nama') || !S(fd, 'telepon')) redirect(back + '&err=' + enc('Nama dan telepon wajib diisi.'));
  if (!ci || !co || ci < hariIni() || co <= ci) redirect(back + '&err=' + enc('Tanggal tidak valid. Check-out harus setelah check-in.'));
  if (tamu < 1 || tamu > k.kapasitas) redirect(back + '&err=' + enc(`Jumlah tamu maksimal ${k.kapasitas} orang.`));
  const s = await one(`SELECT (${SQL_STOK}) sisa FROM kamar k WHERE k.id=?`, [co, ci, kamarId]);
  if (s.sisa <= 0) redirect(back + '&err=' + enc('Kamar penuh pada tanggal tersebut.'));
  const malam = hitungMalam(ci, co), kd = kode('BK');
  await q('INSERT INTO booking (kode,kamar_id,nama_tamu,email,telepon,telepon_idx,jumlah_tamu,checkin,checkout,malam,total_harga) VALUES (?,?,?,?,?,?,?,?,?,?,?)',
    [kd, kamarId, encrypt(S(fd, 'nama')), encrypt(S(fd, 'email')), encrypt(S(fd, 'telepon')), blind(S(fd, 'telepon')), tamu, ci, co, malam, malam * k.harga]);
  redirect(`/booking/sukses/${kd}`);
}

/* ---------- Admin ---------- */
export async function simpanKamar(fd) {
  await requireRole('admin');
  const v = [S(fd, 'nama'), N(fd, 'kapasitas'), N(fd, 'harga'), S(fd, 'kasur'), S(fd, 'fasilitas'), S(fd, 'deskripsi'), N(fd, 'jumlah_unit'), S(fd, 'status') || 'aktif'];
  const id = N(fd, 'id');
  if (id) await q('UPDATE kamar SET nama=?,kapasitas=?,harga=?,kasur=?,fasilitas=?,deskripsi=?,jumlah_unit=?,status=? WHERE id=?', [...v, id]);
  else await q('INSERT INTO kamar (nama,kapasitas,harga,kasur,fasilitas,deskripsi,jumlah_unit,status) VALUES (?,?,?,?,?,?,?,?)', v);
  revalidatePath('/admin/kamar'); redirect('/admin/kamar');
}
export async function hapusKamar(fd) {
  await requireRole('admin');
  const id = N(fd, 'id');
  try { await q('DELETE FROM kamar WHERE id=?', [id]); }
  catch { await q("UPDATE kamar SET status='nonaktif' WHERE id=?", [id]); } // sudah punya booking → dinonaktifkan
  redirect('/admin/kamar');
}
export async function simpanUser(fd) {
  const me = await requireRole('admin');
  const id = N(fd, 'id'), role = S(fd, 'role'), pass = S(fd, 'password');
  if (!['admin', 'petugas', 'manager'].includes(role)) redirect('/admin/pengguna');
  try {
    if (id) {
      await q('UPDATE users SET nama=?,username=?,role=?,status=? WHERE id=?', [S(fd, 'nama'), S(fd, 'username'), role, id === me.id ? 'aktif' : S(fd, 'status'), id]);
      if (pass) await q('UPDATE users SET password=? WHERE id=?', [await hashPassword(pass), id]);
    } else {
      if (!pass) redirect('/admin/pengguna?err=' + enc('Password wajib diisi untuk akun baru.'));
      await q('INSERT INTO users (nama,username,password,role) VALUES (?,?,?,?)', [S(fd, 'nama'), S(fd, 'username'), await hashPassword(pass), role]);
    }
  } catch (e) { if (e?.digest?.startsWith('NEXT_REDIRECT')) throw e; redirect('/admin/pengguna?err=' + enc('Username sudah dipakai.')); }
  redirect('/admin/pengguna');
}
export async function editBooking(fd) {
  await requireRole('admin');
  const id = N(fd, 'id'), b = await one('SELECT b.*, k.harga FROM booking b JOIN kamar k ON k.id=b.kamar_id WHERE b.id=?', [id]);
  if (!b) redirect('/admin/booking');
  const ci = S(fd, 'checkin'), co = S(fd, 'checkout');
  if (b.status_bayar === 'lunas' || co <= ci) redirect('/admin/booking?err=' + enc('Booking lunas atau tanggal tidak valid tidak bisa diubah.'));
  const m = hitungMalam(ci, co);
  await q('UPDATE booking SET nama_tamu=?,telepon=?,telepon_idx=?,email=?,jumlah_tamu=?,checkin=?,checkout=?,malam=?,total_harga=? WHERE id=?',
    [encrypt(S(fd, 'nama')), encrypt(S(fd, 'telepon')), blind(S(fd, 'telepon')), encrypt(S(fd, 'email')), N(fd, 'jumlah_tamu'), ci, co, m, m * b.harga, id]);
  redirect('/admin/booking');
}
export async function batalkanBooking(fd) {
  await requireRole('admin');
  const id = N(fd, 'id'), b = await one('SELECT status,status_bayar FROM booking WHERE id=?', [id]);
  // Ketentuan: tidak bisa dibatalkan bila sudah check-in/check-out atau sudah lunas
  if (!b || ['checkin', 'checkout', 'dibatalkan'].includes(b.status) || b.status_bayar === 'lunas')
    redirect('/admin/booking?err=' + enc('Booking yang sudah lunas / check-in / selesai tidak dapat dibatalkan.'));
  await q("UPDATE booking SET status='dibatalkan' WHERE id=?", [id]);
  redirect('/admin/booking');
}
export async function simpanPengaturan(fd) {
  await requireRole('admin');
  for (const k of ['nama_hotel', 'tagline', 'alamat', 'telepon', 'email', 'tentang', 'rekening'])
    await q('INSERT INTO pengaturan (k,v) VALUES (?,?) ON DUPLICATE KEY UPDATE v=VALUES(v)', [k, S(fd, k)]);
  redirect('/admin/website?ok=1');
}

/* ---------- Petugas ---------- */
export async function konfirmasiBooking(fd) {
  const u = await requireRole('petugas');
  const id = N(fd, 'id'), b = await one('SELECT * FROM booking WHERE id=?', [id]);
  if (!b || b.status !== 'menunggu') redirect('/petugas/booking');
  const s = await one(`SELECT (${SQL_STOK}) sisa FROM kamar k WHERE k.id=?`, [b.checkout, b.checkin, b.kamar_id]);
  // booking ini sendiri ikut terhitung (status menunggu), jadi sisa >= 0 berarti masih muat
  if (s.sisa < 0) redirect('/petugas/booking?err=' + enc('Kamar tidak tersedia.'));
  await q("UPDATE booking SET status='dikonfirmasi', petugas_id=? WHERE id=?", [u.id, id]);
  redirect('/petugas/booking');
}
export async function bayar(fd) {
  const u = await requireRole('petugas');
  const id = N(fd, 'id'), metode = S(fd, 'metode'), nominal = N(fd, 'nominal');
  const b = await one('SELECT * FROM booking WHERE id=?', [id]);
  const back = `/petugas/pembayaran?id=${id}`;
  if (!b || b.status !== 'dikonfirmasi' || b.status_bayar === 'lunas') redirect('/petugas/pembayaran');
  if (!['tunai', 'transfer', 'qris'].includes(metode)) redirect(back + '&err=' + enc('Pilih metode pembayaran.'));
  if (nominal < b.total_harga) redirect(back + '&err=' + enc('Nominal kurang dari total tagihan.'));
  if (metode !== 'tunai' && nominal !== b.total_harga) redirect(back + '&err=' + enc('Transfer/QRIS harus sama dengan total tagihan.'));
  if (S(fd, 'verifikasi') !== 'ya') redirect(back + '&err=' + enc('Centang verifikasi uang/transfer yang diterima.'));
  const kd = kode('PAY');
  await q('INSERT INTO pembayaran (kode_bukti,booking_id,metode,total_tagihan,nominal,kembalian,petugas_id) VALUES (?,?,?,?,?,?,?)', [kd, id, metode, b.total_harga, nominal, nominal - b.total_harga, u.id]);
  await q("UPDATE booking SET status_bayar='lunas' WHERE id=?", [id]);
  redirect(`/petugas/struk/${kd}`);
}
export async function checkIn(fd) {
  await requireRole('petugas');
  const id = N(fd, 'id'), no = S(fd, 'nomor_kamar');
  const b = await one('SELECT * FROM booking WHERE id=?', [id]);
  if (!b || b.status !== 'dikonfirmasi' || b.status_bayar !== 'lunas') redirect('/petugas/inap?err=' + enc('Check-in hanya untuk booking terkonfirmasi dan lunas.'));
  if (!no) redirect('/petugas/inap?err=' + enc('Isi nomor kamar.'));
  await q("UPDATE booking SET status='checkin', nomor_kamar=? WHERE id=?", [no, id]);
  redirect('/petugas/inap');
}
export async function checkOut(fd) {
  await requireRole('petugas');
  await q("UPDATE booking SET status='checkout' WHERE id=? AND status='checkin'", [N(fd, 'id')]);
  redirect('/petugas/inap');
}
