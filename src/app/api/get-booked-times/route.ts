// src/app/api/get-booked-times/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/neon-server';

export async function GET(request: NextRequest) {
  try {
    const date = request.nextUrl.searchParams.get('date');
    if (!date) {
      return NextResponse.json({ success: false, message: 'Lipsește parametrul date' }, { status: 400 });
    }

    const rows = await sql`SELECT time FROM dental_bookings WHERE date = ${date}`;

    return NextResponse.json({ success: true, data: rows });
  } catch (error: any) {
    console.error('❌ Eroare la citirea orelor ocupate:', error);
    return NextResponse.json({ success: false, message: error.message || 'Eroare la citirea orelor ocupate' }, { status: 500 });
  }
}
