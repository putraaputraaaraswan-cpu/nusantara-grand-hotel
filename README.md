# Nusantara Grand Hotel — Next.js + MySQL (Laragon)

1. Start Laragon (Apache/Nginx + MySQL).
2. Import `database/hotel_db.sql` (phpMyAdmin / HeidiSQL). Database `hotel_db` dibuat otomatis.
3. Cek `.env.local` (default: user root, password kosong, DB hotel_db).
4. Terminal di folder ini:  `npm install`  lalu  `npm run dev`
5. Buka http://localhost:3000  — login staf di /login

Akun awal (password disimpan bcrypt): admin/admin123 · petugas/petugas123 · manager/manager123

Keamanan: password = bcrypt (bcryptjs). Data tamu (nama, email, telepon) = AES-256-GCM dengan kunci ENC_KEY di .env.local.
JANGAN mengganti/menghilangkan ENC_KEY setelah ada data, karena data lama tidak bisa dibuka lagi. Jika ingin kunci baru: kosongkan data booking+pembayaran dulu.
