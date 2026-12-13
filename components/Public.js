import Link from 'next/link';
import { q } from '@/lib/db';

// Foto tipe kamar (public/images/rooms/). Dipakai kalau kolom foto di database kosong.
const FOTO = {
  standard: '/images/rooms/standard-room.png',
  superior: '/images/rooms/superior-room.png',
  deluxe: '/images/rooms/deluxe-room.png',
  family: '/images/rooms/family-room.png',
  junior: '/images/rooms/junior-suite.png',
  executive: '/images/rooms/executive-suite.png',
  presidential: '/images/rooms/presidential-suite.png',
};
export function fotoKamar(k) {
  if (k.foto) return k.foto;
  const n = String(k.nama || '').toLowerCase();
  const kunci = Object.keys(FOTO).find((x) => n.includes(x));
  return kunci ? FOTO[kunci] : null;
}

export async function getInfo() {
  const r = await q('SELECT k,v FROM pengaturan');
  return Object.fromEntries(r.map((x) => [x.k, x.v]));
}
export default async function Public({ children }) {
  const i = await getInfo();
  return (<>
    <header className="top"><div className="wrap">
      <Link href="/" className="brand">{i.nama_hotel}<span className="stars">★★★★★</span></Link>
      <nav><Link href="/kamar">Kamar</Link><Link href="/riwayat">Riwayat Booking</Link><Link href="/login">Login Staf</Link></nav>
    </div></header>
    {children}
    <footer className="foot"><div className="wrap">{i.nama_hotel} · {i.alamat} · {i.telepon} · {i.email}</div></footer>
  </>);
}
export function RoomCard({ k, ci, co }) {
  const qs = ci && co ? `?checkin=${ci}&checkout=${co}` : '';
  const foto = fotoKamar(k);
  return (
    <div className="card">
      <div className={`photo p${k.id % 5}`} style={{ position: 'relative', overflow: 'hidden' }}>
        {foto && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={foto}
            alt={k.nama}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }}
          />
        )}
        {foto && <span style={{ position: 'absolute', inset: 0, zIndex: 1, background: 'linear-gradient(to top, rgba(20,10,10,.8), rgba(20,10,10,.05) 60%)' }} />}
        <span style={{ position: 'relative', zIndex: 2 }}>{k.nama}</span>
      </div>
      <div className="pad">
        <div className="price">Rp{Number(k.harga).toLocaleString('id-ID')} <small style={{ fontSize: '.8rem', color: 'var(--mute)', fontFamily: 'system-ui' }}>/ malam</small></div>
        <div style={{ color: 'var(--mute)', fontSize: '.9rem' }}>{k.kasur} · maks. {k.kapasitas} tamu</div>
        <div className="chips">{k.fasilitas.split(',').slice(0, 5).map((f) => <span className="chip" key={f}>{f.trim()}</span>)}</div>
        {k.sisa !== undefined && <div style={{ fontSize: '.85rem', color: k.sisa > 0 ? 'var(--green)' : 'var(--red)' }}>{k.sisa > 0 ? `Tersisa ${k.sisa} kamar` : 'Penuh pada tanggal ini'}</div>}
        <div className="row" style={{ marginTop: 12 }}>
          <Link className="btn ghost sm" href={`/kamar/${k.id}${qs}`}>Detail</Link>
          {(k.sisa === undefined || k.sisa > 0) && <Link className="btn sm" href={`/booking/${k.id}${qs}`}>Pesan</Link>}
        </div>
      </div>
    </div>
  );
}