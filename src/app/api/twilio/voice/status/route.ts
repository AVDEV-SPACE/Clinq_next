// src/app/api/twilio/voice/status/route.ts
// Callback apelat de Twilio după ce <Dial> s-a încheiat (action al verbului Dial din /api/twilio/voice).
// Dacă apelul nu a fost preluat, trimitem un SMS de follow-up de vânzări către apelant.
import { NextRequest, NextResponse } from 'next/server';
import twilio from 'twilio';
import { sendSMS } from '@/lib/sms';

const MISSED_STATUSES = new Set(['no-answer', 'busy', 'failed', 'canceled']);

export async function POST(request: NextRequest) {
  const authToken = process.env.TWILIO_TOKEN;
  const signature = request.headers.get('x-twilio-signature') || '';
  const formData = await request.formData();
  const params: Record<string, string> = {};
  formData.forEach((value, key) => { params[key] = String(value); });

  if (authToken && !twilio.validateRequest(authToken, signature, request.url, params)) {
    return new NextResponse('Forbidden', { status: 403 });
  }

  const dialCallStatus = params.DialCallStatus;
  const callerNumber = params.From;

  if (callerNumber && MISSED_STATUSES.has(dialCallStatus)) {
    const bookingLink = process.env.NEXT_PUBLIC_BASE_URL
      ? `${process.env.NEXT_PUBLIC_BASE_URL}/Prog-custom`
      : '';
    const message = bookingLink
      ? `Buna! Ne pare rau ca nu am putut prelua apelul tau la Dentaal. Programeaza-te rapid online: ${bookingLink} sau te sunam noi in curand. Te asteptam!`
      : `Buna! Ne pare rau ca nu am putut prelua apelul tau la Dentaal. Te sunam noi in cel mai scurt timp pentru a stabili o programare. Te asteptam!`;

    const result = await sendSMS(callerNumber, message);
    if (!result.success) {
      console.error('❌ SMS de follow-up apel nepreluat nu a fost trimis:', result.error);
    }
  }

  const twiml = new twilio.twiml.VoiceResponse();
  return new NextResponse(twiml.toString(), { headers: { 'Content-Type': 'text/xml' } });
}
