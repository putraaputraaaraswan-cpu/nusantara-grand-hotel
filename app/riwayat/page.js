import Public from '@/components/Public';
import { q } from '@/lib/db';
import { blind } from '@/lib/crypto';
import { rp, tgl } from '@/lib/util';
export default async function Riwayat({ searchParams }) {
  const t = (searchParams.telepon || '').trim();
  const rows = t ? await q('SELECT b.*, k.nama tipe FROM booking b JOIN kamar k ON k.id=b.kamar_id WHERE b.telepon_idx=? OR b.kode=? ORDER BY b.id DESC', [blind(t), t]) : [];
  return (<Public><div className="wrap"><section className="blk">
    <h2>Riwayat Booking</h2>
    <form className="box row" action="/riwayat"><input style={{ maxWidth: 320 }} name="telepon" placeholder="No. telepon atau kode booking" defaultValue={t} required /><button className="btn">Cari</button></form>
    {t && rows.length === 0 && <div className="err">Tidak ada pemesanan dengan data tersebut.</div>}
    {rows.length > 0 && <table><thead><tr><th>Kode</th><th>Kamar</th><th>Tanggal</th><th>Total</th><th>Status</th><th>Bayar</th></tr></thead><tbody>
      {rows.map((b) => <tr key={b.id}><td>{b.kode}</td><td>{b.tipe}</td><td>{tgl(b.checkin)} – {tgl(b.checkout)}</td><td>{rp(b.total_harga)}</td><td><span className={`tag ${b.status}`}>{b.status}</span></td><td><span className={`tag ${b.status_bayar}`}>{b.status_bayar}</span></td></tr>)}
    </tbody></table>}
  </section></div></Public>);
}
