import Link from 'next/link';
import Shell from '@/components/Shell';
import { requireRole } from '@/lib/auth';
import { q, one } from '@/lib/db';
import { bayar } from '@/lib/actions';
import { rp, tgl } from '@/lib/util';
export default async function Page({ searchParams }) {
  const u = await requireRole('petugas');
  const list = await q("SELECT b.id,b.kode,b.nama_tamu,b.total_harga FROM booking b WHERE b.status='dikonfirmasi' AND b.status_bayar='belum' ORDER BY b.id");
  const b = searchParams.id ? await one("SELECT b.*, k.nama tipe, k.harga FROM booking b JOIN kamar k ON k.id=b.kamar_id WHERE b.id=? AND b.status='dikonfirmasi' AND b.status_bayar='belum'", [searchParams.id]) : null;
  return (<Shell user={u}><h2>Pembayaran</h2>
    {searchParams.err && <div className="err">{searchParams.err}</div>}
    <div className="box"><b>1. Pilih booking</b>
      <div className="row" style={{ marginTop: 10 }}>{list.map((x) => <Link key={x.id} className={`btn sm ${b?.id === x.id ? '' : 'ghost'}`} href={`/petugas/pembayaran?id=${x.id}`}>{x.kode} · {x.nama_tamu}</Link>)}
        {list.length === 0 && <span>Tidak ada booking yang menunggu pembayaran (konfirmasi booking dulu).</span>}</div></div>
    {b && <div className="box">
      <b>2. Detail booking</b>
      <table style={{ margin: '10px 0' }}><tbody>
        <tr><th>Booking ID</th><td>{b.kode}</td></tr><tr><th>Nama pelanggan</th><td>{b.nama_tamu}</td></tr><tr><th>Tipe kamar</th><td>{b.tipe}</td></tr>
        <tr><th>Check-in</th><td>{tgl(b.checkin)}</td></tr><tr><th>Check-out</th><td>{tgl(b.checkout)}</td></tr>
        <tr><th>Perhitungan</th><td>{b.malam} malam × {rp(b.harga)}</td></tr><tr><th>Total harga</th><td><b>{rp(b.total_harga)}</b></td></tr>
        <tr><th>Status pembayaran</th><td><span className="tag belum">Belum Dibayar</span></td></tr></tbody></table>
      <b>3. Pembayaran</b>
      <form action={bayar} className="form two" style={{ marginTop: 10 }}>
        <input type="hidden" name="id" value={b.id} />
        <div><label>Metode pembayaran</label><select name="metode" required><option value="">Pilih…</option><option value="tunai">Tunai</option><option value="transfer">Transfer Bank</option><option value="qris">QRIS</option></select></div>
        <div><label>Nominal diterima (Rp)</label><input type="number" name="nominal" min={b.total_harga} defaultValue={b.total_harga} required /></div>
        <label style={{ gridColumn: '1/-1', display: 'flex', gap: 8, alignItems: 'center' }}><input type="checkbox" name="verifikasi" value="ya" style={{ width: 'auto' }} /> Saya sudah memverifikasi uang tunai / mutasi transfer / QRIS yang masuk</label>
        <div><button className="btn brass">Konfirmasi Pembayaran</button></div>
      </form></div>}
  </Shell>);
}
