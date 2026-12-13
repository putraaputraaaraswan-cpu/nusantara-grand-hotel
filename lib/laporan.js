import { q, one } from './db';
export async function ambilLaporan(dari, sampai) {
  const pendapatan = await one("SELECT COALESCE(SUM(total_tagihan),0) total, COUNT(*) jml FROM pembayaran WHERE DATE(created_at) BETWEEN ? AND ?", [dari, sampai]);
  const perMetode = await q("SELECT metode, COUNT(*) jml, SUM(total_tagihan) total FROM pembayaran WHERE DATE(created_at) BETWEEN ? AND ? GROUP BY metode", [dari, sampai]);
  const transaksi = await q(`SELECT p.*, b.kode, b.nama_tamu, u.nama petugas FROM pembayaran p JOIN booking b ON b.id=p.booking_id JOIN users u ON u.id=p.petugas_id WHERE DATE(p.created_at) BETWEEN ? AND ? ORDER BY p.id DESC`, [dari, sampai]);
  const booking = await q(`SELECT b.*, k.nama tipe FROM booking b JOIN kamar k ON k.id=b.kamar_id WHERE b.checkin BETWEEN ? AND ? ORDER BY b.checkin DESC`, [dari, sampai]);
  const hari = Math.max(1, Math.round((new Date(sampai) - new Date(dari)) / 86400000) + 1);
  const okupansi = await q(`SELECT k.nama, k.jumlah_unit,
      COALESCE(SUM(GREATEST(0, DATEDIFF(LEAST(b.checkout, DATE_ADD(?, INTERVAL 1 DAY)), GREATEST(b.checkin, ?)))),0) malam,
      COUNT(b.id) jml
    FROM kamar k LEFT JOIN booking b ON b.kamar_id=k.id AND b.status<>'dibatalkan' AND b.checkin<=? AND b.checkout>?
    GROUP BY k.id ORDER BY k.harga`, [sampai, dari, sampai, dari]);
  const kapasitas = okupansi.reduce((a, r) => a + r.jumlah_unit * hari, 0);
  const terjual = okupansi.reduce((a, r) => a + Number(r.malam), 0);
  const petugas = await q(`SELECT u.nama, COUNT(p.id) jml, COALESCE(SUM(p.total_tagihan),0) total FROM users u LEFT JOIN pembayaran p ON p.petugas_id=u.id AND DATE(p.created_at) BETWEEN ? AND ? WHERE u.role='petugas' GROUP BY u.id`, [dari, sampai]);
  return { pendapatan, perMetode, transaksi, booking, okupansi, hari, persenOkupansi: kapasitas ? Math.round((terjual / kapasitas) * 100) : 0, petugas };
}
