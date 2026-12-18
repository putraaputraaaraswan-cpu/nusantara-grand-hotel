-- Schema PostgreSQL untuk Neon.
-- Jalankan hanya pada database Neon yang dituju; tidak mengubah MySQL Laragon.

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(100) NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('admin','petugas','manager')),
  status VARCHAR(20) NOT NULL DEFAULT 'aktif' CHECK (status IN ('aktif','nonaktif')),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS kamar (
  id SERIAL PRIMARY KEY,
  nama VARCHAR(80) NOT NULL,
  kapasitas SMALLINT NOT NULL,
  harga INTEGER NOT NULL,
  kasur VARCHAR(120) NOT NULL,
  fasilitas TEXT NOT NULL,
  deskripsi TEXT,
  foto VARCHAR(255),
  jumlah_unit INTEGER NOT NULL DEFAULT 1,
  status VARCHAR(20) NOT NULL DEFAULT 'aktif' CHECK (status IN ('aktif','nonaktif'))
);

CREATE TABLE IF NOT EXISTS booking (
  id SERIAL PRIMARY KEY,
  kode VARCHAR(20) NOT NULL UNIQUE,
  kamar_id INTEGER NOT NULL REFERENCES kamar(id),
  nama_tamu VARCHAR(400) NOT NULL,
  email VARCHAR(400),
  telepon VARCHAR(400) NOT NULL,
  telepon_idx CHAR(64) NOT NULL,
  jumlah_tamu SMALLINT NOT NULL,
  checkin DATE NOT NULL,
  checkout DATE NOT NULL,
  malam INTEGER NOT NULL,
  total_harga INTEGER NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'menunggu' CHECK (status IN ('menunggu','dikonfirmasi','checkin','checkout','dibatalkan')),
  status_bayar VARCHAR(20) NOT NULL DEFAULT 'belum' CHECK (status_bayar IN ('belum','lunas')),
  nomor_kamar VARCHAR(10),
  petugas_id INTEGER REFERENCES users(id),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS pembayaran (
  id SERIAL PRIMARY KEY,
  kode_bukti VARCHAR(25) NOT NULL UNIQUE,
  booking_id INTEGER NOT NULL UNIQUE REFERENCES booking(id),
  metode VARCHAR(20) NOT NULL CHECK (metode IN ('tunai','transfer','qris')),
  total_tagihan INTEGER NOT NULL,
  nominal INTEGER NOT NULL,
  kembalian INTEGER NOT NULL DEFAULT 0,
  status VARCHAR(20) NOT NULL DEFAULT 'lunas' CHECK (status IN ('lunas')),
  petugas_id INTEGER NOT NULL REFERENCES users(id),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS pengaturan (
  k VARCHAR(40) PRIMARY KEY,
  v TEXT
);

CREATE INDEX IF NOT EXISTS idx_booking_kamar_status_dates ON booking(kamar_id,status,checkin,checkout);
CREATE INDEX IF NOT EXISTS idx_booking_telepon_idx ON booking(telepon_idx);
CREATE INDEX IF NOT EXISTS idx_pembayaran_created_at ON pembayaran(created_at);
