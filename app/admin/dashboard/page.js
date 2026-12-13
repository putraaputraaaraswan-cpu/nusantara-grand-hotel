import Shell, { Stat } from '@/components/Shell';
import { requireRole } from '@/lib/auth';
import { one, q } from '@/lib/db';
import { rp, waktu } from '@/lib/util';
export default async function Page() {
  const u = await requireRole('admin');
  const kamar = await one("SELECT COALESCE(SUM(jumlah_unit),0) total FROM kamar WHERE status='aktif'");
  const terisi = await one("SELECT COUNT(*) n FROM booking WHERE status IN ('dikonfirmasi','checkin') AND checkin<=CURDATE() AND checkout>CURDATE()");
  const bk = await one("SELECT COUNT(*) n FROM booking");
  const pl = await one("SELECT COUNT(DISTINCT telepon_idx) n FROM booking");
  const rev = await one("SELECT COALESCE(SUM(total_tagihan),0) n FROM pembayaran");
  const trx = await q("SELECT p.*, b.kode, u.nama petugas FROM pembayaran p JOIN booking b ON b.id=p.booking_id JOIN users u ON u.id=p.petugas_id ORDER BY p.id DESC LIMIT 5");
  return (<Shell user={u}><h2>Dashboard Admin</h2>
    <div className="stats">
      <Stat v={kamar.total} l="Total kamar" /><Stat v={Math.max(0, kamar.total - terisi.n)} l="Kamar tersedia hari ini" />
      <Stat v={bk.n} l="Total booking" /><Stat v={pl.n} l="Jumlah pelanggan" /><Stat v={rp(rev.n)} l="Total pendapatan" />
    </div>
    <h3>Transaksi terbaru</h3>
    <table><thead><tr><th>Waktu</th><th>Booking</th><th>Metode</th><th>Total</th><th>Petugas</th></tr></thead><tbody>
      {trx.map((t) => <tr key={t.id}><td>{waktu(t.created_at)}</td><td>{t.kode}</td><td>{t.metode}</td><td>{rp(t.total_tagihan)}</td><td>{t.petugas}</td></tr>)}
    </tbody></table></Shell>);
}
