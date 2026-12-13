import Shell from '@/components/Shell';
import { requireRole } from '@/lib/auth';
import { q } from '@/lib/db';
import { editBooking, batalkanBooking } from '@/lib/actions';
import { rp, tgl } from '@/lib/util';
export default async function Page({ searchParams }) {
  const u = await requireRole('admin');
  const rows = await q('SELECT b.*, k.nama tipe FROM booking b JOIN kamar k ON k.id=b.kamar_id ORDER BY b.id DESC');
  return (<Shell user={u}><h2>Semua Booking</h2>
    {searchParams.err && <div className="err">{searchParams.err}</div>}
    {rows.map((b) => (<details className="box" key={b.id}>
      <summary><b>{b.kode}</b> · {b.nama_tamu} · {b.tipe} · {tgl(b.checkin)}–{tgl(b.checkout)} · {rp(b.total_harga)} · <span className={`tag ${b.status}`}>{b.status}</span> <span className={`tag ${b.status_bayar}`}>{b.status_bayar}</span></summary>
      <form action={editBooking} className="form two" style={{ marginTop: 14 }}>
        <input type="hidden" name="id" value={b.id} />
        <div><label>Nama tamu</label><input name="nama" defaultValue={b.nama_tamu} /></div>
        <div><label>Telepon</label><input name="telepon" defaultValue={b.telepon} /></div>
        <div><label>Email</label><input name="email" defaultValue={b.email} /></div>
        <div><label>Jumlah tamu</label><input type="number" name="jumlah_tamu" defaultValue={b.jumlah_tamu} /></div>
        <div><label>Check-in</label><input type="date" name="checkin" defaultValue={b.checkin} /></div>
        <div><label>Check-out</label><input type="date" name="checkout" defaultValue={b.checkout} /></div>
        <div className="row"><button className="btn">Simpan perubahan</button></div>
      </form>
      <form action={batalkanBooking} style={{ marginTop: 10 }}><input type="hidden" name="id" value={b.id} /><button className="btn red sm">Batalkan booking</button> <small>Hanya bila belum lunas dan belum check-in.</small></form>
    </details>))}
  </Shell>);
}
