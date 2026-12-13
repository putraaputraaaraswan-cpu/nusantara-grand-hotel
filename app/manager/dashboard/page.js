import Shell, { Stat } from '@/components/Shell';
import { requireRole } from '@/lib/auth';
import { one } from '@/lib/db';
import { ambilLaporan } from '@/lib/laporan';
import { rp, hariIni, awalBulan } from '@/lib/util';
import Link from 'next/link';
export default async function Page() {
  const u = await requireRole('manager');
  const L = await ambilLaporan(awalBulan(), hariIni());
  const inap = await one("SELECT COUNT(*) n FROM booking WHERE status='checkin'");
  const belum = await one("SELECT COUNT(*) n FROM booking WHERE status_bayar='belum' AND status<>'dibatalkan'");
  const batal = await one("SELECT COUNT(*) n FROM booking WHERE status='dibatalkan' AND checkin>=?", [awalBulan()]);
  return (<Shell user={u}><h2>Dashboard Manager</h2><p style={{ color: 'var(--mute)' }}>Ringkasan bulan berjalan</p>
    <div className="stats">
      <Stat v={rp(L.pendapatan.total)} l="Pendapatan bulan ini" /><Stat v={L.booking.length} l="Booking bulan ini" /><Stat v={L.persenOkupansi + '%'} l="Okupansi kamar" />
      <Stat v={inap.n} l="Tamu sedang menginap" /><Stat v={belum.n} l="Booking belum dibayar" /><Stat v={batal.n} l="Booking dibatalkan" />
    </div>
    <Link className="btn" href="/manager/laporan">Buka laporan lengkap & filter periode</Link>
  </Shell>);
}
