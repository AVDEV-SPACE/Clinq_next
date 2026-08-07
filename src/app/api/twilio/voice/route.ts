// src/app/api/twilio/voice/route.ts
// Webhook apelat de Twilio când cineva sună numărul clinicii.
// Trebuie configurat în Twilio Console: Phone Numbers → numărul tău → "A call comes in" → acest URL.
import { NextRequest, NextResponse } from 'next/server';
import twilio from 'twilio';

export async function POST(request: NextRequest) {
  const authToken = process.env.TWILIO_TOKEN;
  const signature = request.headers.get('x-twilio-signature') || '';
  const formData = await request.formData();
  const params: Record<string, string> = {};
  formData.forEach((value, key) => { params[key] = String(value); });

  if (authToken && !twilio.validateRequest(authToken, signature, request.url, params)) {
    return new NextResponse('Forbidden', { status: 403 });
  }

  const twiml = new twilio.twiml.VoiceResponse();
  const clinicPhone = process.env.CLINIC_PHONE_NUMBER;

  if (!clinicPhone) {
    console.error('CLINIC_PHONE_NUMBER nu este configurat în .env');
    twiml.say({ language: 'ro-RO' }, 'Ne pare rău, momentan nu vă putem prelua apelul. Vă rugăm reveniți mai târziu.');
    return new NextResponse(twiml.toString(), { headers: { 'Content-Type': 'text/xml' } });
  }

  const dial = twiml.dial({
    timeout: 20,
    action: '/api/twilio/voice/status',
    method: 'POST',
  });
  dial.number(clinicPhone);

  return new NextResponse(twiml.toString(), { headers: { 'Content-Type': 'text/xml' } });
}
