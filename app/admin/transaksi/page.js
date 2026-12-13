import Shell from '@/components/Shell';
import { requireRole } from '@/lib/auth';
import { q } from '@/lib/db';
import { rp, waktu } from '@/lib/util';
export default async function Page() {
  const u = await requireRole('admin');
  const rows = await q(`SELECT p.*, b.kode, b.nama_tamu, u.nama petugas FROM pembayaran p JOIN booking b ON b.id=p.booking_id JOIN users u ON u.id=p.petugas_id ORDER BY p.id DESC`);
  const belum = await q("SELECT b.kode,b.nama_tamu,b.total_harga FROM booking b WHERE b.status_bayar='belum' AND b.status<>'dibatalkan'");
  return (<Shell user={u}><h2>Pengawasan Transaksi</h2>
    <table><thead><tr><th>Waktu</th><th>Bukti</th><th>Booking</th><th>Tamu</th><th>Metode</th><th>Tagihan</th><th>Diterima</th><th>Status</th><th>Petugas</th></tr></thead><tbody>
      {rows.map((t) => <tr key={t.id}><td>{waktu(t.created_at)}</td><td>{t.kode_bukti}</td><td>{t.kode}</td><td>{t.nama_tamu}</td><td>{t.metode}</td><td>{rp(t.total_tagihan)}</td><td>{rp(t.nominal)}</td><td><span className="tag lunas">{t.status}</span></td><td>{t.petugas}</td></tr>)}
    </tbody></table>
    <h3 style={{ marginTop: 24 }}>Belum dibayar ({belum.length})</h3>
    <table><thead><tr><th>Booking</th><th>Tamu</th><th>Tagihan</th></tr></thead><tbody>{belum.map((b) => <tr key={b.kode}><td>{b.kode}</td><td>{b.nama_tamu}</td><td>{rp(b.total_harga)}</td></tr>)}</tbody></table>
  </Shell>);
}
