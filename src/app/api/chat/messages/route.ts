// src/app/api/chat/messages/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { saveMessage } from '@/lib/chatStore';

export async function POST(request: NextRequest) {
  try {
    const { sessionId, role, content } = await request.json();

    if (!sessionId || !role || !content) {
      return NextResponse.json({ success: false, message: 'sessionId, role și content sunt obligatorii' }, { status: 400 });
    }
    if (role !== 'user' && role !== 'assistant') {
      return NextResponse.json({ success: false, message: 'role invalid' }, { status: 400 });
    }

    await saveMessage(sessionId, role, String(content).slice(0, 4000));
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('[CHAT MESSAGES] Eroare:', error?.message);
    return NextResponse.json({ success: false, message: 'Mesajul nu a putut fi salvat' });
  }
}
