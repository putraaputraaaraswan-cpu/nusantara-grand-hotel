import { NextResponse } from 'next/server';
import { q } from '@/lib/db';

export async function GET() {
try {
const data = await q('SELECT * FROM kamar LIMIT 1');

return NextResponse.json({
  success: true,
  message: 'Neon PostgreSQL berhasil terhubung!',
  data
});

} catch (error) {
console.error('Database Error:', error);

return NextResponse.json({
  success: false,
  message: error.message
}, { status: 500 });

}
}