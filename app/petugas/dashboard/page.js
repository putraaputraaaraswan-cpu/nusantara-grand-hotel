import Shell, { Stat } from '@/components/Shell';
import { requireRole } from '@/lib/auth';
import { one } from '@/lib/db';
import { rp } from '@/lib/util';
import Link from 'next/link';
export default async function Page() {
  const u = await requireRole('petugas');
  const c = async (w) => (await one(`SELECT COUNT(*) n FROM booking WHERE ${w}`)).n;
  const hari = await one('SELECT COALESCE(SUM(total_tagihan),0) n FROM pembayaran WHERE DATE(created_at)=CURDATE() AND petugas_id=?', [u.id]);
  return (<Shell user={u}><h2>Dashboard Petugas</h2>
    <div className="stats">
      <Stat v={await c("status='menunggu'")} l="Booking menunggu konfirmasi" />
      <Stat v={await c("status='dikonfirmasi' AND status_bayar='belum'")} l="Menunggu pembayaran" />
      <Stat v={await c("status='dikonfirmasi' AND status_bayar='lunas'")} l="Siap check-in" />
      <Stat v={await c("status='checkin'")} l="Tamu menginap" />
      <Stat v={rp(hari.n)} l="Transaksi Anda hari ini" />
    </div>
    <div className="row"><Link className="btn" href="/petugas/booking">Booking masuk</Link><Link className="btn brass" href="/petugas/pembayaran">Pembayaran</Link><Link className="btn ghost" href="/petugas/inap">Check-in / out</Link></div>
  </Shell>);
}
