import { q } from '../../lib/db';

// Selalu ambil data terbaru dari database
export const dynamic = 'force-dynamic';

// Link halaman pemesanan
const linkPesan = (id) => `/booking?kamar_id=${id}`;

async function ambilKamar() {
  const rows = await q(
    `SELECT id, nama, kapasitas, harga, kasur, fasilitas, deskripsi
     FROM kamar
     WHERE status = 'aktif'
     ORDER BY harga ASC`
  );

  return rows;
}

const rupiah = (n) =>
  'Rp ' + Number(n).toLocaleString('id-ID');

export default async function HalamanKamar() {
  let kamar = [];
  let error = null;

  try {
    kamar = await ambilKamar();
  } catch (e) {
    error = e.message;
  }

  return (
    <main style={{
      maxWidth: 1100,
      margin: '0 auto',
      padding: '32px 16px',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <h1 style={{ fontSize: 28, marginBottom: 4 }}>
        Pilihan Kamar
      </h1>

      <p style={{ color: '#666', marginBottom: 24 }}>
        Nusantara Grand Hotel
      </p>

      {error && (
        <p style={{
          background: '#fee',
          color: '#900',
          padding: 12,
          borderRadius: 8
        }}>
          Gagal mengambil data kamar: {error}
        </p>
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: 20
      }}>
        {kamar.map((k) => (
          <article key={k.id} style={{
            border: '1px solid #e5e5e5',
            borderRadius: 12,
            overflow: 'hidden',
            background: '#fff'
          }}>
            {k.foto ? (
              <img
                src={k.foto}
                alt={k.nama}
                style={{
                  width: '100%',
                  height: 200,
                  objectFit: 'cover',
                  display: 'block'
                }}
              />
            ) : (
              <div style={{
                height: 200,
                background: '#eee',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#999'
              }}>
                Foto belum tersedia
              </div>
            )}

            <div style={{ padding: 16 }}>
              <h2 style={{
                fontSize: 20,
                margin: '0 0 4px'
              }}>
                {k.nama}
              </h2>

              <p style={{
                color: '#666',
                fontSize: 14,
                margin: '0 0 8px'
              }}>
                {k.kasur} · maks. {k.kapasitas} tamu
              </p>

              {k.deskripsi && (
                <p style={{
                  fontSize: 14,
                  margin: '0 0 8px'
                }}>
                  {k.deskripsi}
                </p>
              )}

              <p style={{
                fontSize: 13,
                color: '#555',
                margin: '0 0 12px'
              }}>
                {String(k.fasilitas || '')
                  .split(',')
                  .map((f) => f.trim())
                  .join(' • ')}
              </p>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <strong style={{ fontSize: 18 }}>
                  {rupiah(k.harga)}
                  <span style={{
                    fontSize: 12,
                    fontWeight: 400,
                    color: '#666'
                  }}>
                    {' '}/ malam
                  </span>
                </strong>

                <a
                  href={linkPesan(k.id)}
                  style={{
                    background: '#1f4fd8',
                    color: '#fff',
                    padding: '8px 16px',
                    borderRadius: 8,
                    textDecoration: 'none'
                  }}
                >
                  Pesan
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}