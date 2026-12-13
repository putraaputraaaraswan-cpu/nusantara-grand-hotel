import Shell from '@/components/Shell';
import { requireRole } from '@/lib/auth';
import { getInfo } from '@/components/Public';
import { simpanPengaturan } from '@/lib/actions';
const F = [['nama_hotel', 'Nama hotel'], ['tagline', 'Tagline beranda'], ['alamat', 'Alamat'], ['telepon', 'Telepon'], ['email', 'Email'], ['rekening', 'Rekening transfer']];
export default async function Page({ searchParams }) {
  const u = await requireRole('admin'); const i = await getInfo();
  return (<Shell user={u}><h2>Informasi Website Hotel</h2>
    {searchParams.ok && <div className="ok">Informasi website disimpan.</div>}
    <form action={simpanPengaturan} className="box form" style={{ maxWidth: 640 }}>
      {F.map(([k, l]) => <div key={k}><label>{l}</label><input name={k} defaultValue={i[k]} /></div>)}
      <div><label>Tentang hotel</label><textarea name="tentang" rows="3" defaultValue={i.tentang} /></div>
      <div><button className="btn">Simpan</button></div>
    </form></Shell>);
}
