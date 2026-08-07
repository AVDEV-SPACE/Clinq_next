// src/app/api/submit-booking/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/neon-server';

interface BookingData {
  name: string; phone: string; email: string; service: string; date: string; time: string;
}

export async function POST(request: NextRequest) {
  try {
    let booking: BookingData;
    try { booking = await request.json(); }
    catch { return NextResponse.json({ success: false, message: 'Date invalide trimise' }, { status: 400 }); }

    const { name, phone, email, service, date, time } = booking;
    if (!name || !phone || !email || !service || !date || !time) {
      return NextResponse.json({ success: false, message: 'Datele de programare sunt incomplete' }, { status: 400 });
    }

    await sql`
      INSERT INTO dental_bookings (name, phone, email, service, date, time)
      VALUES (${name}, ${phone}, ${email}, ${service}, ${date}, ${time})
    `;

    return NextResponse.json({ success: true, message: 'Programare salvată cu succes' });
  } catch (error: any) {
    console.error('❌ Eroare la salvarea programării:', error);
    return NextResponse.json({ success: false, message: error.message || 'Eroare la salvarea programării' }, { status: 500 });
  }
}
