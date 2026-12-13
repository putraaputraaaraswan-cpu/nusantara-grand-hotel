-- Import lewat phpMyAdmin / HeidiSQL Laragon (file ini membuat database hotel_db sendiri)
CREATE DATABASE IF NOT EXISTS hotel_db CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE hotel_db;

DROP TABLE IF EXISTS pembayaran;
DROP TABLE IF EXISTS booking;
DROP TABLE IF EXISTS kamar;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS pengaturan;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(100) NOT NULL,                   -- hash bcrypt
  role ENUM('admin','petugas','manager') NOT NULL,
  status ENUM('aktif','nonaktif') NOT NULL DEFAULT 'aktif',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE kamar (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(80) NOT NULL,                        -- tipe kamar
  kapasitas TINYINT NOT NULL,
  harga INT NOT NULL,                               -- per malam
  kasur VARCHAR(120) NOT NULL,
  fasilitas TEXT NOT NULL,                          -- dipisah koma
  deskripsi TEXT,
  jumlah_unit INT NOT NULL DEFAULT 1,               -- stok kamar tipe ini
  status ENUM('aktif','nonaktif') NOT NULL DEFAULT 'aktif'
);

CREATE TABLE booking (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kode VARCHAR(20) NOT NULL UNIQUE,                 -- Booking ID
  kamar_id INT NOT NULL,
  nama_tamu VARCHAR(400) NOT NULL,                  -- terenkripsi AES-256-GCM
  email VARCHAR(400),                               -- terenkripsi AES-256-GCM
  telepon VARCHAR(400) NOT NULL,                    -- terenkripsi AES-256-GCM
  telepon_idx CHAR(64) NOT NULL,                    -- blind index (HMAC) untuk pencarian telepon
  jumlah_tamu TINYINT NOT NULL,
  checkin DATE NOT NULL,
  checkout DATE NOT NULL,
  malam INT NOT NULL,
  total_harga INT NOT NULL,
  status ENUM('menunggu','dikonfirmasi','checkin','checkout','dibatalkan') NOT NULL DEFAULT 'menunggu',
  status_bayar ENUM('belum','lunas') NOT NULL DEFAULT 'belum',
  nomor_kamar VARCHAR(10),
  petugas_id INT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (kamar_id) REFERENCES kamar(id)
);

CREATE TABLE pembayaran (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kode_bukti VARCHAR(25) NOT NULL UNIQUE,
  booking_id INT NOT NULL UNIQUE,
  metode ENUM('tunai','transfer','qris') NOT NULL,
  total_tagihan INT NOT NULL,
  nominal INT NOT NULL,                             -- uang diterima
  kembalian INT NOT NULL DEFAULT 0,
  status ENUM('lunas') NOT NULL DEFAULT 'lunas',
  petugas_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (booking_id) REFERENCES booking(id),
  FOREIGN KEY (petugas_id) REFERENCES users(id)
);

CREATE TABLE pengaturan (
  k VARCHAR(40) PRIMARY KEY,
  v TEXT
);

INSERT INTO users (nama, username, password, role) VALUES
('Administrator', 'admin',   '$2a$10$g.9mkOliI6nZo11d6b3.OO72NRiqluE/.lq3TxLtS1pFPPBhmS4Xq',   'admin'),
('Petugas Satu',   'petugas', '$2a$10$h9kS5UIi0phrFS0xm7yeWe6qgFRk/UB3jp73nQrVwyrVYuhI86F0i', 'petugas'),
('Manager Hotel',  'manager', '$2a$10$RtjDUzfdvEZ0iN8KtKqSOuREHcr37EbVfOuEbnieBs8sCsJ2P.voK', 'manager');

INSERT INTO kamar (nama, kapasitas, harga, kasur, fasilitas, deskripsi, jumlah_unit) VALUES
('Standard Room', 2, 250000, '1 Double Bed', 'AC,TV LED,WiFi Gratis,Shower,Air Panas,Handuk', 'Kamar ringkas dan nyaman untuk menginap singkat.', 10),
('Superior Room', 2, 350000, '1 Queen Bed', 'AC,TV LED,WiFi Gratis,Kulkas Mini,Shower,Meja Kerja', 'Kamar lebih luas dengan kasur queen dan kulkas mini.', 8),
('Deluxe Room', 2, 450000, '1 King Bed', 'AC,TV LED,WiFi Gratis,Balkon,Bathtub,Pemandangan Kota', 'Kamar dengan balkon dan bathtub, cocok untuk pasangan.', 6),
('Family Room', 4, 650000, '1 Queen Bed + 2 Single Bed', 'AC,TV LED,WiFi Gratis,Sofa,Kulkas Mini,Sarapan Gratis', 'Muat satu keluarga, termasuk sarapan.', 5),
('Junior Suite', 2, 750000, '1 King Bed', 'AC,TV LED,WiFi Gratis,Sofa,Bathtub,Ruang Tamu,Hair Dryer', 'Suite dengan ruang tamu terpisah.', 4),
('Executive Suite', 2, 1000000, '1 King Bed', 'AC,Smart TV,WiFi Gratis,Balkon,Bathtub,Ruang Tamu,Brankas,Pemandangan Kolam Renang', 'Suite eksekutif dengan balkon menghadap kolam renang.', 3),
('Presidential Suite', 4, 2000000, '1 King Bed + 2 Single Bed', 'AC,Smart TV,WiFi Gratis,Ruang Tamu,Dapur Mini,Bathtub,Balkon,Brankas,Sarapan Gratis', 'Kamar terbaik kami, lengkap dengan dapur mini.', 2);

INSERT INTO pengaturan (k, v) VALUES
('nama_hotel', 'Nusantara Grand Hotel'),
('tagline', 'Menginap nyaman, pesan dalam semenit.'),
('alamat', 'Jl. Margonda Raya No. 1, Depok, Jawa Barat'),
('telepon', '(021) 555-0123'),
('email', 'reservasi@nusantaragrand.example'),
('tentang', 'Hotel bintang empat dengan kamar bersih, sarapan lokal, dan resepsionis 24 jam.'),
('rekening', 'BCA 1234567890 a.n. Nusantara Grand Hotel');

-- Contoh data booking (data pribadi sudah terenkripsi dengan ENC_KEY bawaan di .env.local)
INSERT INTO booking (kode, kamar_id, nama_tamu, email, telepon, telepon_idx, jumlah_tamu, checkin, checkout, malam, total_harga, status, status_bayar, nomor_kamar, petugas_id) VALUES
('BK-DEMO001', 3, 'enc:v1:U5q+oaHKoe0R+XZu2pxLZQ/GXHXfNVBcKzY643SP+p/5fOXveG0M7w==', 'enc:v1:1MwlJqPDMckIfpDL5a47W8tZKF6JlLldmk/OomA+6ottjEVsM4Tm2wJwR00=', 'enc:v1:eeoM2mrZLu9mXiss80axGdOtL9bLXvVZS2Z5ZlNsWriyk9qewCQSDg==', '6e2fd36a4a77a00d39d512aefdcae42c5e80c45cd5dd25863f82d3e4be332b3b', 2, CURDATE(), DATE_ADD(CURDATE(), INTERVAL 2 DAY), 2, 900000, 'checkin', 'lunas', '305', 2),
('BK-DEMO002', 1, 'enc:v1:RTiyZSkP6uL0gxulmrWBvQzeTu2mFqCtEQ+HH36iw/Wqi3ned3km', 'enc:v1:Zn22X6INXLTBOitrOKpxUpTp5XBdOy2ndYf7tGJdPDwtISondNK9ogf9U0A=', 'enc:v1:+2HTN9ehCc3V6BCVCUpSDXteEN6ZyINSduA8h3x9/0qh+Im5jNf2dA==', 'fdc41da4eed65764512073a0a4b9771d1b0e2049f601c34a4515d069ce233d63', 2, DATE_ADD(CURDATE(), INTERVAL 1 DAY), DATE_ADD(CURDATE(), INTERVAL 3 DAY), 2, 500000, 'menunggu', 'belum', NULL, NULL);
INSERT INTO pembayaran (kode_bukti, booking_id, metode, total_tagihan, nominal, kembalian, petugas_id) VALUES
('PAY-DEMO001', 1, 'tunai', 900000, 1000000, 100000, 2);
