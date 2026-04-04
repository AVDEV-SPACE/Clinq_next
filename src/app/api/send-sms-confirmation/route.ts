// src/app/api/send-sms-confirmation/route.ts
import { NextRequest, NextResponse } from 'next/server';
import twilio from 'twilio';

const client = twilio(
  process.env.TWILIO_SID,
  process.env.TWILIO_TOKEN
);

export async function POST(request: NextRequest) {
  try {
    const { phone, name, date, time, service } = await request.json();

    if (!phone || !name || !date || !time) {
      return NextResponse.json(
        { success: false, error: 'Lipsesc date obligatorii' },
        { status: 400 }
      );
    }

    // Formatare dată în limba română
    const formatDate = (dateStr: string) => {
      const dateObj = new Date(dateStr);
      const options: Intl.DateTimeFormatOptions = { 
        weekday: 'long', 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
      };
      return dateObj.toLocaleDateString('ro-RO', options);
    };

    const formattedDate = formatDate(date);
    const message = `Buna ${name}! Programarea ta la Dentaal este confirmata: ${formattedDate}, ora ${time}. Strada Petru Rareș 20, Baia Mare. Te asteptam!`;

    // Curățare număr de telefon
    const cleanPhone = phone.replace(/\D/g, '');
    const formattedPhone = phone.startsWith('+') 
      ? phone 
      : `+40${cleanPhone.startsWith('40') ? cleanPhone.substring(2) : cleanPhone}`;

    const sms = await client.messages.create({
      body: message,
      from: process.env.TWILIO_NUMBER,
      to: formattedPhone,
    });

    console.log('✅ SMS trimis:', sms.sid);
    
    return NextResponse.json({ 
      success: true, 
      sid: sms.sid,
      message: 'SMS trimis cu succes' 
    });

  } catch (error: any) {
    console.error('❌ Eroare la trimiterea SMS:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Eroare la trimiterea SMS' 
      },
      { status: 500 }
    );
  }
}