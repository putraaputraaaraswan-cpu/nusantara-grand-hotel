import Link from 'next/link';
import { login } from '@/lib/actions';
export default function Login({ searchParams }) {
  return (<div className="narrow box" style={{ marginTop: 80 }}>
    <h2>Login Staf</h2>
    <p style={{ color: 'var(--mute)' }}>Admin, Petugas, dan Manager masuk lewat halaman ini.</p>
    {searchParams.err && <div className="err">Username atau password salah.</div>}
    <form action={login} className="form">
      <div><label>Username</label><input name="username" required autoFocus /></div>
      <div><label>Password</label><input type="password" name="password" required /></div>
      <button className="btn">Masuk</button>
    </form>
    <p><Link href="/">← Ke website hotel</Link></p>
  </div>);
}
