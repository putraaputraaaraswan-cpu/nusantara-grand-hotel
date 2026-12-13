import { notFound } from 'next/navigation';
import Public from '@/components/Public';
import { one } from '@/lib/db';
import { buatBooking } from '@/lib/actions';
import { rp, hariIni, hitungMalam } from '@/lib/util';
export default async function BookingForm({ params, searchParams }) {
  const k = await one("SELECT * FROM kamar WHERE id=? AND status='aktif'", [params.id]);
  if (!k) notFound();
  const ci = searchParams.checkin || '', co = searchParams.checkout || '';
  const malam = ci && co && co > ci ? hitungMalam(ci, co) : 0;
  return (<Public><div className="wrap"><section className="blk" style={{ maxWidth: 640 }}>
    <h2>Pesan {k.nama}</h2>
    <p>{rp(k.harga)} / malam · maks. {k.kapasitas} tamu</p>
    {searchParams.err && <div className="err">{searchParams.err}</div>}
    {malam > 0 && <div className="ok">{malam} malam · perkiraan total <b>{rp(malam * k.harga)}</b></div>}
    <form action={buatBooking} className="box form two">
      <input type="hidden" name="kamar_id" value={k.id} />
      <div><label>Check-in</label><input type="date" name="checkin" min={hariIni()} defaultValue={ci} required /></div>
      <div><label>Check-out</label><input type="date" name="checkout" min={hariIni()} defaultValue={co} required /></div>
      <div><label>Nama lengkap</label><input name="nama" required /></div>
      <div><label>No. telepon</label><input name="telepon" required /></div>
      <div><label>Email</label><input type="email" name="email" /></div>
      <div><label>Jumlah tamu</label><input type="number" name="jumlah_tamu" min="1" max={k.kapasitas} defaultValue="1" required /></div>
      <div style={{ gridColumn: '1/-1' }}><button className="btn">Kirim pemesanan</button></div>
    </form>
  </section></div></Public>);
}
