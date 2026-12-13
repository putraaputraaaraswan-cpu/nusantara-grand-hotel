-- ============================================================
-- Import foto tipe kamar - Nusantara Grand Hotel
-- Cara pakai: pilih database hotel kamu di HeidiSQL/phpMyAdmin, lalu Import / jalankan file ini.
-- Script otomatis mencari tabel tipe kamar, menambah kolom foto bila belum ada,
-- lalu mengisi path foto sesuai nama tipe (Standard, Superior, Deluxe, Family, Junior, Executive, Presidential).
-- Foto dipasang di: public/images/rooms/
-- ============================================================

-- 1) Tabel pemetaan (selalu dibuat, bisa dipakai manual juga)
DROP TABLE IF EXISTS foto_tipe_kamar;
CREATE TABLE foto_tipe_kamar (
  kata_kunci VARCHAR(30) NOT NULL PRIMARY KEY,
  tipe       VARCHAR(50) NOT NULL,
  foto       VARCHAR(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO foto_tipe_kamar (kata_kunci, tipe, foto) VALUES
('standard',     'Standard Room',     '/images/rooms/standard-room.png'),
('superior',     'Superior Room',     '/images/rooms/superior-room.png'),
('deluxe',       'Deluxe Room',       '/images/rooms/deluxe-room.png'),
('family',       'Family Room',       '/images/rooms/family-room.png'),
('junior',       'Junior Suite',      '/images/rooms/junior-suite.png'),
('executive',    'Executive Suite',   '/images/rooms/executive-suite.png'),
('presidential', 'Presidential Suite','/images/rooms/presidential-suite.png');

-- 2) Cari tabel tipe kamar & kolom namanya
SET @db  = DATABASE();
SET @tbl = (SELECT table_name FROM information_schema.tables
            WHERE table_schema=@db AND table_name <> 'foto_tipe_kamar'
              AND (table_name LIKE '%tipe%kamar%' OR table_name LIKE '%kamar%tipe%' OR table_name LIKE '%room%type%' OR table_name LIKE '%type%room%')
            ORDER BY LENGTH(table_name) LIMIT 1);
SET @namecol = (SELECT column_name FROM information_schema.columns
            WHERE table_schema=@db AND table_name=@tbl
              AND column_name IN ('nama_tipe','tipe_kamar','nama_tipe_kamar','nama','name','tipe','type','room_type')
            ORDER BY FIELD(column_name,'nama_tipe','tipe_kamar','nama_tipe_kamar','nama','name','tipe','type','room_type') LIMIT 1);
SET @fotocol = (SELECT column_name FROM information_schema.columns
            WHERE table_schema=@db AND table_name=@tbl
              AND column_name IN ('foto','gambar','image','photo','img','foto_kamar','gambar_kamar')
            ORDER BY FIELD(column_name,'foto','gambar','image','photo','img','foto_kamar','gambar_kamar') LIMIT 1);

-- 3) Tambah kolom foto jika belum ada
SET @sql = IF(@tbl IS NOT NULL AND @fotocol IS NULL,
              CONCAT('ALTER TABLE `', @tbl, '` ADD COLUMN `foto` VARCHAR(255) NULL'),
              'DO 0');
PREPARE s FROM @sql; EXECUTE s; DEALLOCATE PREPARE s;
SET @fotocol = IFNULL(@fotocol, 'foto');

-- 4) Isi foto sesuai nama tipe
SET @sql = IF(@tbl IS NOT NULL AND @namecol IS NOT NULL,
  CONCAT('UPDATE `', @tbl, '` t JOIN foto_tipe_kamar m ON LOWER(t.`', @namecol, '`) COLLATE utf8mb4_general_ci LIKE CONCAT(''%'', m.kata_kunci, ''%'') COLLATE utf8mb4_general_ci SET t.`', @fotocol, '` = m.foto'),
  'DO 0');
PREPARE s FROM @sql; EXECUTE s; DEALLOCATE PREPARE s;

-- 5) Hasil: tabel & kolom yang dipakai (NULL = tidak ketemu, pakai tabel foto_tipe_kamar secara manual)
SELECT @tbl AS tabel_tipe_kamar, @namecol AS kolom_nama, @fotocol AS kolom_foto;
