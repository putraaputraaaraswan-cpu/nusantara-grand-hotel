import { rp, tgl, waktu, awalBulan, hariIni } from '@/lib/util';
export function Filter({ dari, sampai, action }) {
  return (<form className="box row noprint" action={action}>
    <div><label>Dari tanggal</label><input type="date" name="dari" defaultValue={dari} /></div>
    <div><label>Sampai tanggal</label><input type="date" name="sampai" defaultValue={sampai} /></div>
    <button className="btn" style={{ alignSelf: 'end' }}>Terapkan filter</button>
  </form>);
}
export const periode = (sp) => ({ dari: sp.dari || awalBulan(), sampai: sp.sampai || hariIni() });
export default function LaporanView({ L }) {
  return (<>
    <div className="stats">
      <div className="stat"><b>{rp(L.pendapatan.total)}</b><span>Pendapatan periode ({L.pendapatan.jml} transaksi)</span></div>
      <div className="stat"><b>{L.booking.length}</b><span>Booking (check-in di periode)</span></div>
      <div className="stat"><b>{L.persenOkupansi}%</b><span>Okupansi kamar ({L.hari} hari)</span></div>
    </div>
    <h3>Laporan okupansi per tipe kamar</h3>
    <table><thead><tr><th>Tipe</th><th>Unit</th><th>Booking</th><th>Malam terjual</th><th>Okupansi</th></tr></thead><tbody>
      {L.okupansi.map((r) => { const p = Math.min(100, Math.round(r.malam / (r.jumlah_unit * L.hari) * 100)); return (
        <tr key={r.nama}><td>{r.nama}</td><td>{r.jumlah_unit}</td><td>{r.jml}</td><td>{r.malam}</td><td><div className="bar"><i style={{ width: p + '%' }} /></div>{p}%</td></tr>); })}
    </tbody></table>
    <h3 style={{ marginTop: 24 }}>Pendapatan per metode pembayaran</h3>
    <table><thead><tr><th>Metode</th><th>Transaksi</th><th>Total</th></tr></thead><tbody>
      {L.perMetode.map((m) => <tr key={m.metode}><td>{m.metode}</td><td>{m.jml}</td><td>{rp(m.total)}</td></tr>)}
      {L.perMetode.length === 0 && <tr><td colSpan="3">Belum ada transaksi di periode ini.</td></tr>}
    </tbody></table>
    <h3 style={{ marginTop: 24 }}>Performa petugas</h3>
    <table><thead><tr><th>Petugas</th><th>Transaksi diproses</th><th>Nilai</th></tr></thead><tbody>
      {L.petugas.map((p) => <tr key={p.nama}><td>{p.nama}</td><td>{p.jml}</td><td>{rp(p.total)}</td></tr>)}
    </tbody></table>
    <h3 style={{ marginTop: 24 }}>Seluruh transaksi</h3>
    <table><thead><tr><th>Waktu</th><th>Bukti</th><th>Booking</th><th>Tamu</th><th>Metode</th><th>Total</th><th>Petugas</th></tr></thead><tbody>
      {L.transaksi.map((t) => <tr key={t.id}><td>{waktu(t.created_at)}</td><td>{t.kode_bukti}</td><td>{t.kode}</td><td>{t.nama_tamu}</td><td>{t.metode}</td><td>{rp(t.total_tagihan)}</td><td>{t.petugas}</td></tr>)}
    </tbody></table>
    <h3 style={{ marginTop: 24 }}>Laporan booking pelanggan</h3>
    <table><thead><tr><th>Kode</th><th>Tamu</th><th>Tipe</th><th>Tanggal</th><th>Total</th><th>Status</th><th>Bayar</th></tr></thead><tbody>
      {L.booking.map((b) => <tr key={b.id}><td>{b.kode}</td><td>{b.nama_tamu}</td><td>{b.tipe}</td><td>{tgl(b.checkin)} – {tgl(b.checkout)}</td><td>{rp(b.total_harga)}</td><td><span className={`tag ${b.status}`}>{b.status}</span></td><td><span className={`tag ${b.status_bayar}`}>{b.status_bayar}</span></td></tr>)}
    </tbody></table>
  </>);
}
