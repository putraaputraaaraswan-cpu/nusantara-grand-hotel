import Shell from '@/components/Shell';
import { requireRole } from '@/lib/auth';
import { q } from '@/lib/db';
import { simpanUser } from '@/lib/actions';
function Form({ x = {} }) {
  return (<form action={simpanUser} className="form two">
    {x.id && <input type="hidden" name="id" value={x.id} />}
    <div><label>Nama</label><input name="nama" defaultValue={x.nama} required /></div>
    <div><label>Username</label><input name="username" defaultValue={x.username} required /></div>
    <div><label>Password {x.id && '(kosongkan jika tidak diganti)'}</label><input type="password" name="password" /></div>
    <div><label>Hak akses (role)</label><select name="role" defaultValue={x.role || 'petugas'}><option>petugas</option><option>manager</option><option>admin</option></select></div>
    {x.id && <div><label>Status</label><select name="status" defaultValue={x.status}><option>aktif</option><option>nonaktif</option></select></div>}
    <div style={{ alignSelf: 'end' }}><button className="btn">{x.id ? 'Simpan' : 'Buat akun'}</button></div>
  </form>);
}
export default async function Page({ searchParams }) {
  const u = await requireRole('admin');
  const rows = await q('SELECT id,nama,username,role,status FROM users ORDER BY role,id');
  return (<Shell user={u}><h2>Kelola Pengguna</h2>
    {searchParams.err && <div className="err">{searchParams.err}</div>}
    <details className="box"><summary><b>+ Buat akun Petugas / Manager</b></summary><div style={{ marginTop: 14 }}><Form /></div></details>
    {rows.map((x) => (<details className="box" key={x.id}><summary><b>{x.nama}</b> ({x.username}) · {x.role} · <span className={`tag ${x.status === 'aktif' ? 'lunas' : 'belum'}`}>{x.status}</span></summary><div style={{ marginTop: 14 }}><Form x={x} /></div></details>))}
  </Shell>);
}
