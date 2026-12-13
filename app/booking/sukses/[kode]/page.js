import Link from 'next/link';
import { notFound } from 'next/navigation';
import Public, { getInfo } from '@/components/Public';
import { one } from '@/lib/db';
import { rp, tgl } from '@/lib/util';
export default async function Sukses({ params }) {
  const b = await one('SELECT b.*, k.nama tipe FROM booking b JOIN kamar k ON k.id=b.kamar_id WHERE b.kode=?', [params.kode]);
  if (!b) notFound();
  const i = await getInfo();
  return (<Public><div className="wrap"><section className="blk" style={{ maxWidth: 620 }}>
    <div className="ok">Pemesanan diterima. Simpan kode booking Anda.</div>
    <div className="box">
      <h2>{b.kode}</h2>
      <p>{b.nama_tamu} · {b.tipe}<br />{tgl(b.checkin)} – {tgl(b.checkout)} ({b.malam} malam)<br />Total: <b>{rp(b.total_harga)}</b></p>
      <p>Petugas akan mengonfirmasi pesanan Anda. Pembayaran dilakukan di resepsionis (tunai, transfer, atau QRIS).<br />Rekening transfer: {i.rekening}</p>
      <Link className="btn" href="/">Kembali ke beranda</Link>
    </div></section></div></Public>);
}
