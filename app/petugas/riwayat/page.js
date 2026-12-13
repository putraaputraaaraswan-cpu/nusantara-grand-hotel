import Link from 'next/link';
import Shell from '@/components/Shell';
import { requireRole } from '@/lib/auth';
import { q } from '@/lib/db';
import { rp, waktu } from '@/lib/util';
export default async function Page() {
  const u = await requireRole('petugas');
  const rows = await q("SELECT p.*, b.kode, b.nama_tamu, u.nama petugas FROM pembayaran p JOIN booking b ON b.id=p.booking_id JOIN users u ON u.id=p.petugas_id ORDER BY p.id DESC LIMIT 200");
  return (<Shell user={u}><h2>Riwayat Transaksi</h2>
    <p style={{ color: 'var(--mute)' }}>Hanya-baca. Koreksi transaksi dilakukan melalui Admin.</p>
    <table><thead><tr><th>Waktu</th><th>Bukti</th><th>Booking</th><th>Tamu</th><th>Metode</th><th>Total</th><th>Petugas</th><th></th></tr></thead><tbody>
      {rows.map((t) => <tr key={t.id}><td>{waktu(t.created_at)}</td><td>{t.kode_bukti}</td><td>{t.kode}</td><td>{t.nama_tamu}</td><td>{t.metode}</td><td>{rp(t.total_tagihan)}</td><td>{t.petugas}</td><td><Link href={`/petugas/struk/${t.kode_bukti}`}>Bukti</Link></td></tr>)}
    </tbody></table></Shell>);
}
