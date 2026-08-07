// src/app/api/chat/sessions/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { startSession, endSession, markSessionBooked, saveChatContact } from '@/lib/chatStore';

export async function POST(request: NextRequest) {
  try {
    const { sessionId, action, clientName, clientEmail, clientPhone } = await request.json();

    if (!sessionId || !action) {
      return NextResponse.json({ success: false, message: 'sessionId și action sunt obligatorii' }, { status: 400 });
    }

    switch (action) {
      case 'start':  await startSession(sessionId); break;
      case 'end':    await endSession(sessionId); break;
      case 'booked': await markSessionBooked(sessionId); break;
      default:
        return NextResponse.json({ success: false, message: `Acțiune necunoscută: ${action}` }, { status: 400 });
    }

    if (clientName || clientEmail || clientPhone) {
      await saveChatContact(sessionId, { clientName, clientEmail, clientPhone });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    // Nu întoarcem 500: widget-ul nu are ce face cu eroarea, iar conversația
    // trebuie să continue chiar dacă transcriptul nu s-a salvat.
    console.error('[CHAT SESSIONS] Eroare:', error?.message);
    return NextResponse.json({ success: false, message: 'Sesiunea nu a putut fi salvată' });
  }
}
