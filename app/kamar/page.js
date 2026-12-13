import Public, { RoomCard } from '@/components/Public';
import { q } from '@/lib/db';
export default async function Kamar() {
  const rooms = await q("SELECT * FROM kamar WHERE status='aktif' ORDER BY harga");
  return (<Public><div className="wrap"><section className="blk"><h2>Daftar Kamar</h2>
    <div className="grid">{rooms.map((k) => <RoomCard key={k.id} k={k} />)}</div></section></div></Public>);
}
