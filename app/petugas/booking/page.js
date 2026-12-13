import Shell from '@/components/Shell';
import { requireRole } from '@/lib/auth';
import { q } from '@/lib/db';
import { konfirmasiBooking } from '@/lib/actions';
import { rp, tgl, SQL_STOK } from '@/lib/util';
export default async function Page({ searchParams }) {
  const u = await requireRole('petugas');
  const rows = await q("SELECT b.*, k.nama tipe, k.kapasitas FROM booking b JOIN kamar k ON k.id=b.kamar_id WHERE b.status='menunggu' ORDER BY b.id");
  const sisa = {};
  for (const b of rows) {
    const r = await q(`SELECT (${SQL_STOK}) s FROM kamar k WHERE k.id=?`, [b.checkout, b.checkin, b.kamar_id]);
    sisa[b.id] = r[0].s;
  }
  return (<Shell user={u}><h2>Booking Masuk</h2>
    {searchParams.err && <div className="err">{searchParams.err}</div>}
    <table><thead><tr><th>Kode</th><th>Pelanggan</th><th>Kamar</th><th>Tanggal</th><th>Tamu</th><th>Total</th><th>Ketersediaan</th><th></th></tr></thead><tbody>
      {rows.map((b) => <tr key={b.id}><td>{b.kode}</td><td>{b.nama_tamu}<br /><small>{b.telepon}{b.email && ' · ' + b.email}</small></td><td>{b.tipe}</td><td>{tgl(b.checkin)} – {tgl(b.checkout)}<br /><small>{b.malam} malam</small></td><td>{b.jumlah_tamu}/{b.kapasitas}</td><td>{rp(b.total_harga)}</td>
        <td>{sisa[b.id] >= 0 ? <span className="tag lunas">Tersedia</span> : <span className="tag belum">Penuh</span>}</td>
        <td>{sisa[b.id] >= 0 && <form action={konfirmasiBooking}><input type="hidden" name="id" value={b.id} /><button className="btn sm">Konfirmasi</button></form>}</td></tr>)}
      {rows.length === 0 && <tr><td colSpan="8">Tidak ada booking yang menunggu.</td></tr>}
    </tbody></table></Shell>);
}
