import Link from 'next/link';
import { logout } from '@/lib/actions';
const NAV = {
  admin: [['dashboard', 'Dashboard'], ['kamar', 'Kelola Kamar'], ['pengguna', 'Pengguna'], ['booking', 'Booking'], ['transaksi', 'Transaksi'], ['laporan', 'Laporan'], ['website', 'Info Website']],
  petugas: [['dashboard', 'Dashboard'], ['booking', 'Booking Masuk'], ['pembayaran', 'Pembayaran'], ['inap', 'Check-in / Check-out'], ['riwayat', 'Riwayat Transaksi']],
  manager: [['dashboard', 'Dashboard'], ['laporan', 'Laporan']],
};
export default function Shell({ user, children }) {
  return (<div className="app">
    <aside className="side">
      <span className="brand">Nusantara Grand<span className="stars">★★★★★</span></span><small>{user.role} · {user.nama}</small>
      <nav>{NAV[user.role].map(([p, l]) => <Link key={p} href={`/${user.role}/${p}`}>{l}</Link>)}</nav>
      <form action={logout}><button className="btn ghost" style={{ width: '100%' }}>Keluar</button></form>
    </aside>
    <main className="main">{children}</main>
  </div>);
}
export const Stat = ({ v, l }) => <div className="stat"><b>{v}</b><span>{l}</span></div>;
