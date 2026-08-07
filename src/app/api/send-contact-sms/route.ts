// src/app/api/send-contact-sms/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { sendSMS } from '@/lib/sms';

export async function POST(request: NextRequest) {
  try {
    const { phone, name } = await request.json();

    if (!phone || !name) {
      return NextResponse.json(
        { success: false, error: 'Lipsesc date obligatorii' },
        { status: 400 }
      );
    }

    const message = `Buna ${name}! Am primit cererea ta la Dentaal. Te contactam telefonic in cel mai scurt timp pentru a stabili o programare. Pentru urgente: 0745 068 273.`;

    const result = await sendSMS(phone, message);

    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error || 'Eroare la trimiterea SMS' }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'SMS de follow-up trimis cu succes' });
  } catch (error: any) {
    console.error('❌ Eroare la trimiterea SMS de follow-up:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Eroare la trimiterea SMS' },
      { status: 500 }
    );
  }
}
