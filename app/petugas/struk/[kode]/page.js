import { notFound } from 'next/navigation';
import Link from 'next/link';
import Shell from '@/components/Shell';
import PrintBtn from '@/components/PrintBtn';
import { getInfo } from '@/components/Public';
import { requireRole } from '@/lib/auth';
import { one } from '@/lib/db';
import { rp, tgl, waktu } from '@/lib/util';
export default async function Page({ params }) {
  const u = await requireRole('petugas');
  const t = await one("SELECT p.*, b.kode, b.nama_tamu, b.checkin, b.checkout, b.malam, k.nama tipe, us.nama petugas FROM pembayaran p JOIN booking b ON b.id=p.booking_id JOIN kamar k ON k.id=b.kamar_id JOIN users us ON us.id=p.petugas_id WHERE p.kode_bukti=?", [params.kode]);
  if (!t) notFound();
  const i = await getInfo();
  const R = ({ a, b }) => <div className="r"><span>{a}</span><span>{b}</span></div>;
  return (<Shell user={u}>
    <div className="struk">
      <b>{i.nama_hotel}</b><br />{i.alamat}<hr />
      <R a="Bukti" b={t.kode_bukti} /><R a="Waktu" b={waktu(t.created_at)} /><R a="Booking ID" b={t.kode} /><R a="Tamu" b={t.nama_tamu} /><hr />
      <R a="Kamar" b={t.tipe} /><R a="Check-in" b={tgl(t.checkin)} /><R a="Check-out" b={tgl(t.checkout)} /><R a="Lama" b={`${t.malam} malam`} /><hr />
      <R a="Total" b={rp(t.total_tagihan)} /><R a="Metode" b={t.metode.toUpperCase()} /><R a="Diterima" b={rp(t.nominal)} /><R a="Kembalian" b={rp(t.kembalian)} />
      <R a="Status" b="LUNAS" /><hr />Petugas: {t.petugas}<br />Terima kasih telah menginap.
    </div>
    <div className="row noprint" style={{ justifyContent: 'center' }}><PrintBtn /><Link className="btn ghost" href="/petugas/pembayaran">Pembayaran lain</Link><Link className="btn ghost" href="/petugas/inap">Ke check-in</Link></div>
  </Shell>);
}
