import Shell from '@/components/Shell';
import { requireRole } from '@/lib/auth';
import { q } from '@/lib/db';
import { simpanKamar, hapusKamar } from '@/lib/actions';
import { rp } from '@/lib/util';
function Form({ k = {} }) {
  return (<form action={simpanKamar} className="form two">
    {k.id && <input type="hidden" name="id" value={k.id} />}
    <div><label>Tipe kamar</label><input name="nama" defaultValue={k.nama} required /></div>
    <div><label>Harga / malam (Rp)</label><input type="number" name="harga" defaultValue={k.harga} required /></div>
    <div><label>Kapasitas</label><input type="number" name="kapasitas" defaultValue={k.kapasitas || 2} required /></div>
    <div><label>Jumlah unit</label><input type="number" name="jumlah_unit" defaultValue={k.jumlah_unit || 1} required /></div>
    <div><label>Jenis kasur</label><input name="kasur" defaultValue={k.kasur} required /></div>
    <div><label>Status</label><select name="status" defaultValue={k.status || 'aktif'}><option>aktif</option><option>nonaktif</option></select></div>
    <div style={{ gridColumn: '1/-1' }}><label>Fasilitas (pisahkan dengan koma)</label><input name="fasilitas" defaultValue={k.fasilitas} required /></div>
    <div style={{ gridColumn: '1/-1' }}><label>Deskripsi</label><textarea name="deskripsi" rows="2" defaultValue={k.deskripsi} /></div>
    <div><button className="btn">{k.id ? 'Simpan perubahan' : 'Tambah kamar'}</button></div>
  </form>);
}
export default async function Page() {
  const u = await requireRole('admin');
  const rows = await q('SELECT * FROM kamar ORDER BY harga');
  return (<Shell user={u}><h2>Kelola Kamar</h2>
    <details className="box"><summary><b>+ Tambah kamar baru</b></summary><div style={{ marginTop: 14 }}><Form /></div></details>
    {rows.map((k) => (<details className="box" key={k.id}>
      <summary><b>{k.nama}</b> · {rp(k.harga)} · {k.jumlah_unit} unit · <span className={`tag ${k.status === 'aktif' ? 'lunas' : 'belum'}`}>{k.status}</span></summary>
      <div style={{ marginTop: 14 }}><Form k={k} />
        <form action={hapusKamar} style={{ marginTop: 10 }}><input type="hidden" name="id" value={k.id} /><button className="btn red sm">Hapus kamar</button> <small>Jika sudah punya booking, kamar hanya dinonaktifkan.</small></form></div>
    </details>))}
  </Shell>);
}
