
import Public, { RoomCard, getInfo } from '@/components/Public';
import { q } from '@/lib/db';
import { hariIni, SQL_STOK } from '@/lib/util';

export default async function Home({ searchParams }) {
  const i = await getInfo();
  const ci = searchParams.checkin || '', co = searchParams.checkout || '';
  const cari = ci && co && co > ci;
  const rooms = cari
    ? await q(`SELECT k.*, (${SQL_STOK}) sisa FROM kamar k WHERE k.status='aktif' ORDER BY k.harga`, [co, ci])
    : await q("SELECT * FROM kamar WHERE status='aktif' ORDER BY harga");
  const today = hariIni();
  return (
    <Public>
      <section className="hero"><div className="wrap">
        <div className="stars">WELCOME TO NUSANTARA GRAND HOTEL</div>
        <h1>{i.tagline}</h1>
        <div className="rule" />
        <p>{i.tentang}</p>
      </div></section>
      <div className="wrap">
        <form className="search" action="/">
          <div><label>Check-in</label><input type="date" name="checkin" min={today} defaultValue={ci} required /></div>
          <div><label>Check-out</label><input type="date" name="checkout" min={today} defaultValue={co} required /></div>
          <button className="btn brass">Cari kamar</button>
        </form>
        <div className="perks"><span>Resepsionis 24 jam</span><span>Sarapan lokal</span><span>WiFi gratis di semua kamar</span></div>
        <section className="blk">
          <h2>{cari ? 'Kamar untuk tanggal pilihan Anda' : 'Tipe kamar kami'}</h2>
          {searchParams.checkout && !cari && <div className="err">Check-out harus setelah check-in.</div>}
          <div className="grid">{rooms.map((k) => <RoomCard key={k.id} k={k} ci={cari ? ci : ''} co={cari ? co : ''} />)}</div>
        </section>
      </div>
    </Public>
  );
}
