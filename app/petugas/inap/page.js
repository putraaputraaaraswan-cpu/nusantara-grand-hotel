import Shell from '@/components/Shell';
import { requireRole } from '@/lib/auth';
import { q } from '@/lib/db';
import { checkIn, checkOut } from '@/lib/actions';
import { tgl } from '@/lib/util';
export default async function Page({ searchParams }) {
  const u = await requireRole('petugas');
  const masuk = await q("SELECT b.*, k.nama tipe FROM booking b JOIN kamar k ON k.id=b.kamar_id WHERE b.status='dikonfirmasi' AND b.status_bayar='lunas' ORDER BY b.checkin");
  const inap = await q("SELECT b.*, k.nama tipe FROM booking b JOIN kamar k ON k.id=b.kamar_id WHERE b.status='checkin' ORDER BY b.checkout");
  return (<Shell user={u}><h2>Check-in / Check-out</h2>
    {searchParams.err && <div className="err">{searchParams.err}</div>}
    <h3>Siap check-in (sudah lunas)</h3>
    <table><thead><tr><th>Kode</th><th>Tamu</th><th>Kamar</th><th>Tanggal</th><th>Nomor kamar</th></tr></thead><tbody>
      {masuk.map((b) => <tr key={b.id}><td>{b.kode}</td><td>{b.nama_tamu}</td><td>{b.tipe}</td><td>{tgl(b.checkin)} – {tgl(b.checkout)}</td>
        <td><form action={checkIn} className="row"><input type="hidden" name="id" value={b.id} /><input name="nomor_kamar" placeholder="mis. 305" style={{ width: 100 }} required /><button className="btn sm">Check-in</button></form></td></tr>)}
      {masuk.length === 0 && <tr><td colSpan="5">Tidak ada tamu yang siap check-in.</td></tr>}
    </tbody></table>
    <h3 style={{ marginTop: 24 }}>Sedang menginap</h3>
    <table><thead><tr><th>Kode</th><th>Tamu</th><th>Kamar</th><th>No.</th><th>Check-out</th><th></th></tr></thead><tbody>
      {inap.map((b) => <tr key={b.id}><td>{b.kode}</td><td>{b.nama_tamu}</td><td>{b.tipe}</td><td>{b.nomor_kamar}</td><td>{tgl(b.checkout)}</td>
        <td><form action={checkOut}><input type="hidden" name="id" value={b.id} /><button className="btn brass sm">Check-out</button></form></td></tr>)}
      {inap.length === 0 && <tr><td colSpan="6">Tidak ada tamu menginap.</td></tr>}
    </tbody></table></Shell>);
}
