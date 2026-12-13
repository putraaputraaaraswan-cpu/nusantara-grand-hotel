import Link from 'next/link';
import { notFound } from 'next/navigation';
import Public from '@/components/Public';
import { one } from '@/lib/db';
import { rp } from '@/lib/util';
export default async function Detail({ params, searchParams }) {
  const k = await one("SELECT * FROM kamar WHERE id=? AND status='aktif'", [params.id]);
  if (!k) notFound();
  const qs = searchParams.checkin ? `?checkin=${searchParams.checkin}&checkout=${searchParams.checkout}` : '';
  return (<Public><div className="wrap"><section className="blk">
    <div className={`photo p${k.id % 5}`} style={{ height: 240, borderRadius: 10, fontSize: '1.6rem' }}>{k.nama}</div>
    <div className="box" style={{ marginTop: 20 }}>
      <h1>{k.nama}</h1>
      <p>{k.deskripsi}</p>
      <p><b>Jenis kasur:</b> {k.kasur}<br /><b>Kapasitas:</b> {k.kapasitas} orang<br /><b>Harga:</b> <span className="price">{rp(k.harga)}</span> / malam</p>
      <h3>Fasilitas</h3>
      <div className="chips">{k.fasilitas.split(',').map((f) => <span className="chip" key={f}>{f.trim()}</span>)}</div>
      <div className="row"><Link className="btn" href={`/booking/${k.id}${qs}`}>Pesan kamar ini</Link><Link className="btn ghost" href="/kamar">Kembali</Link></div>
    </div></section></div></Public>);
}
