import Shell from '@/components/Shell';
import LaporanView, { Filter, periode } from '@/components/LaporanView';
import { requireRole } from '@/lib/auth';
import { ambilLaporan } from '@/lib/laporan';
export default async function Page({ searchParams }) {
  const u = await requireRole('admin');
  const { dari, sampai } = periode(searchParams);
  return (<Shell user={u}><h2>Laporan Pendapatan & Operasional</h2><Filter dari={dari} sampai={sampai} action="/admin/laporan" /><LaporanView L={await ambilLaporan(dari, sampai)} /></Shell>);
}
