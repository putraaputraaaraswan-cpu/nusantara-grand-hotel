export const rp = (n) => 'Rp' + Number(n || 0).toLocaleString('id-ID');
export const tgl = (d) => d ? new Date(String(d).slice(0, 10) + 'T00:00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '-';
export const waktu = (d) => d ? String(d).slice(0, 16).replace('T', ' ') : '-';
export const hitungMalam = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);
export const hariIni = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
export const awalBulan = () => hariIni().slice(0, 8) + '01';
export const kode = (p) => p + '-' + Date.now().toString(36).toUpperCase() + Math.floor(Math.random() * 90 + 10);
export const SQL_STOK = `k.jumlah_unit - COALESCE((SELECT COUNT(*) FROM booking b WHERE b.kamar_id=k.id AND b.status IN ('menunggu','dikonfirmasi','checkin') AND b.checkin < ? AND b.checkout > ?),0)`;
// parameter: (checkout, checkin)
