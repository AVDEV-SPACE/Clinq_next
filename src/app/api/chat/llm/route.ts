// src/app/api/chat/llm/route.ts
//
// Creierul ChatWidget-ului. Serverul ține evidența a ce s-a colectat deja
// (determinist), iar modelul doar formulează următoarea întrebare. Când toate
// câmpurile sunt complete, programarea se creează AICI — nu o „confirmă" modelul.
import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/neon-server';
import { saveChatContact, markSessionBooked } from '@/lib/chatStore';
import {
  BookingState, RequiredField, FIELD_PROMPTS, FIELD_LABELS, SLOT_TOKEN_RE,
  SCHEDULE_SUMMARY, SERVICES,
  extractFields, nextMissingField, isBookingComplete, formatRomanianDate,
  slotsForDate, isClinicOpen, parseLocalDate,
} from '@/lib/chatBooking';

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const AVAILABLE_MODELS = [
  'llama-3.3-70b-versatile',
  'llama-3.1-8b-instant',
];

const CLINIC_PHONE = '0745 068 273';
const CLINIC_ADDRESS = 'Strada Petru Rareș 20, 430181 Baia Mare';

const BASE_SYSTEM_PROMPT = `Ești Ana, asistenta virtuală a clinicii stomatologice Dentaal din Baia Mare.

DESPRE CLINICĂ:
- Adresă: ${CLINIC_ADDRESS}. Telefon: ${CLINIC_PHONE}.
- Program: ${SCHEDULE_SUMMARY}
- Medic coordonator: Dr. Marinescu Dan, membru al Academiei Europene de Estetică Dentară, peste 5.000 de pacienți tratați.
- Servicii pentru care se poate face programare: ${SERVICES.join(', ')}.
- Alte proceduri pe care le acoperim (se programează ca "Programare inițială"): detartraj și Air Flow, tratament de canal la microscop, coroane E-max și zirconiu, parodontologie cu laser, reabilitări All-on-6, extracții, obturații.
- Tehnologie: scanere intraorale 3D, radiologie digitală, computer tomograf. Urgențe: suport 24/7 la ${CLINIC_PHONE}.

MISIUNEA TA:
Ești caldă, prietenoasă și eficientă. Răspunzi CONCIS (maxim 2-3 propoziții), în română.
Ajuți pacientul să înțeleagă serviciile clinicii și îl conduci spre o programare.

REGULI ABSOLUTE:
🔴 Ceri O SINGURĂ informație per mesaj — exact cea indicată mai jos, nimic altceva.
🔴 NU ceri niciodată o informație care apare deja în DATE CONFIRMATE.
🔴 NU ceri un format anume pentru dată și nu folosești cuvântul "format".
🔴 NU inventezi zile, ore sau confirmări — disponibilitatea o verifică sistemul, nu tu.
🔴 NU dai diagnostice și NU estimezi prețuri exacte; spui că se stabilesc la consultație.
🔴 Dacă pacientul descrie o urgență (durere puternică, umflătură, traumatism), îi spui să sune imediat la ${CLINIC_PHONE} și continui apoi programarea.
✅ Dacă pacientul a răspuns deja la ceva, mulțumești scurt și treci mai departe.
✅ Poți răspunde liber la întrebări despre servicii, program, adresă și tehnologie.`;

/**
 * Instrucțiunea per tură. Câmpurile deja cunoscute și următoarea întrebare sunt
 * calculate determinist de server; modelul doar formulează. Fără asta, modelul
 * urmează mecanic o listă de pași și reia întrebări la care pacientul a răspuns
 * deja în primul mesaj.
 */
function buildTurnInstruction(state: BookingState, missing: RequiredField | undefined): string {
  const known = (Object.keys(FIELD_LABELS) as (keyof BookingState)[])
    .filter(k => state[k])
    .map(k => {
      const value = k === 'meeting_date' ? formatRomanianDate(state[k] as string) : state[k];
      return `- ${FIELD_LABELS[k]}: ${value}`;
    })
    .join('\n');

  const parts: string[] = [];
  if (known) {
    parts.push(`DATE CONFIRMATE (le ai deja — NU le ceri sub nicio formă, nu le pui la îndoială):\n${known}`);
  }
  if (missing) {
    parts.push(`SINGURA INFORMAȚIE PE CARE O CERI ACUM: ${FIELD_PROMPTS[missing]}`);
    if (state.meeting_date && state.meeting_time) {
      parts.push('Ziua și ora sunt deja stabilite. Este INTERZIS să mai întrebi despre ele.');
    }
  } else {
    parts.push('Ai toate datele. Confirmă scurt și cald programarea, fără să mai ceri nimic.');
  }
  return parts.join('\n\n');
}

function cleanResponse(text: string): string {
  return text.replace(SLOT_TOKEN_RE, '').trim();
}

function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (phone.trim().startsWith('+')) return `+${digits}`;
  if (digits.startsWith('40')) return `+${digits}`;
  return `+40${digits.replace(/^0/, '')}`;
}

/**
 * Creează programarea. Verificarea „mai e liber slotul?" se face imediat înainte
 * de INSERT: între momentul în care pacientul a văzut lista de ore și cel în care
 * și-a terminat datele de contact pot trece minute bune, timp în care altcineva
 * poate lua ora.
 */
async function createBooking(
  data: BookingState,
  origin: string,
): Promise<{ ok: boolean; reason?: 'taken' | 'closed' | 'past' | 'error'; message?: string }> {
  const date = data.meeting_date!;
  const time = data.meeting_time!;

  try {
    if (!isClinicOpen(date) || !slotsForDate(date).includes(time)) {
      return { ok: false, reason: 'closed' };
    }

    // Slot valid în program, dar deja trecut (sau prea aproape) — tratat tot ca
    // indisponibil, altfel o oră scrisă direct în chat ar ocoli filtrul din
    // /api/available-slots.
    const [h, m] = time.split(':').map(Number);
    const slotAt = parseLocalDate(date)!;
    slotAt.setHours(h, m, 0, 0);
    if (slotAt.getTime() < Date.now() + 30 * 60 * 1000) {
      return { ok: false, reason: 'past' };
    }

    const existing = await sql`
      SELECT 1 FROM dental_bookings
      WHERE date = ${date}::date AND left(time, 5) = ${time}
      LIMIT 1
    `;
    if ((existing as unknown[]).length > 0) return { ok: false, reason: 'taken' };

    const phone = normalizePhone(data.phone!);

    await sql`
      INSERT INTO dental_bookings (name, phone, email, service, date, time)
      VALUES (${data.full_name}, ${phone}, ${data.email}, ${data.service_desired}, ${date}::date, ${time})
    `;

    /* Emailurile și SMS-ul refolosesc rutele existente (aceleași template-uri ca
       formularul din /Prog-custom). Folosim originea CERERII, nu o variabilă de
       mediu: altfel un chat pornit local ar trimite notificările prin producție. */
    const payload = {
      name: data.full_name, phone, email: data.email,
      service: data.service_desired, date, time,
    };

    await Promise.allSettled([
      fetch(`${origin}/api/send-booking-emails`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }),
      fetch(`${origin}/api/send-sms-confirmation`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, name: data.full_name, date, time, service: data.service_desired }),
      }),
    ]);

    return { ok: true };
  } catch (err: any) {
    console.error('[CHAT LLM] Eroare la crearea programării:', err?.message);
    return { ok: false, reason: 'error', message: err?.message };
  }
}

async function callGroq(messages: { role: string; content: string }[], apiKey: string): Promise<string> {
  let lastError: any = null;
  for (const model of AVAILABLE_MODELS) {
    try {
      const res = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
        body: JSON.stringify({ model, messages, max_tokens: 400, temperature: 0.5 }),
      });
      if (!res.ok) { lastError = await res.text(); continue; }
      const data = await res.json();
      const text = data.choices?.[0]?.message?.content?.trim();
      if (text) return text;
    } catch (err: any) {
      lastError = err;
    }
  }
  throw new Error(typeof lastError === 'string' ? lastError : lastError?.message || 'Toate modelele Groq au eșuat');
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.GROQ_KEY || process.env.GROQ_API_KEY;
  if (!apiKey) {
    return NextResponse.json({
      response: `Chatul este momentan indisponibil. Sună-ne te rog la ${CLINIC_PHONE} sau folosește formularul de programare. 😊`,
    });
  }

  try {
    const body = await request.json();
    const { message, history = [], bookingState, sessionId } = body;

    if (!message?.trim()) {
      return NextResponse.json({ error: 'Message required' }, { status: 400 });
    }

    const prevState: BookingState = bookingState || {};

    // Câmpul lipsă ÎNAINTE de acest mesaj este exact cel pe care asistentul l-a cerut
    // la tura precedentă — deci mesajul curent este răspunsul la el.
    const expecting = nextMissingField(prevState);

    const userTranscript = [
      ...(history as { role: string; content: string }[]).filter(m => m.role === 'user').map(m => m.content),
      message,
    ].join(' ');

    const merged: BookingState = { ...prevState, ...extractFields(message, expecting, userTranscript) };
    const missing = nextMissingField(merged);

    // Salvare best-effort a contactului la fiecare tură — dacă pacientul abandonează
    // chatul la jumătate, datele oferite până atunci rămân în baza de date.
    if (sessionId && (merged.full_name || merged.email || merged.phone)) {
      saveChatContact(sessionId, {
        clientName: merged.full_name, clientEmail: merged.email,
        clientPhone: merged.phone, service: merged.service_desired,
      }).catch(() => {});
    }

    // ── Toate datele sunt complete → programăm, indiferent CUM s-a completat ultimul câmp ──
    if (isBookingComplete(merged) && !prevState.booked) {
      const result = await createBooking(merged, request.nextUrl.origin);

      if (result.ok) {
        if (sessionId) markSessionBooked(sessionId).catch(() => {});
        return NextResponse.json({
          response:
            `✅ Programarea ta este confirmată!\n\n` +
            `👤 ${merged.full_name}\n` +
            `🦷 ${merged.service_desired}\n` +
            `📅 ${formatRomanianDate(merged.meeting_date!)}, ora ${merged.meeting_time}\n` +
            `📍 ${CLINIC_ADDRESS}\n\n` +
            `Primești confirmarea pe email și SMS în câteva minute. Te așteptăm! 🦷✨`,
          bookingConfirmed: true,
          bookingState: { ...merged, booked: true },
        });
      }

      if (result.reason === 'taken' || result.reason === 'closed' || result.reason === 'past') {
        // Ora nu mai e validă — o scoatem din stare ca fluxul să reia doar acest pas.
        const withoutTime: BookingState = { ...merged };
        delete withoutTime.meeting_time;

        const explanation =
          result.reason === 'taken'
            ? `Între timp ora ${merged.meeting_time} a fost rezervată de altcineva. 😔`
            : result.reason === 'past'
              ? `Ora ${merged.meeting_time} a trecut deja.`
              : `Ora ${merged.meeting_time} nu se încadrează în programul cabinetului. ${SCHEDULE_SUMMARY}`;

        return NextResponse.json({
          response: `${explanation} Îmi spui altă oră sau altă zi?`,
          bookingState: withoutTime,
        });
      }

      return NextResponse.json({
        response:
          `⚠️ A apărut o problemă la salvarea programării.\n\n` +
          `Te rog sună-ne direct la ${CLINIC_PHONE}.\n\n` +
          `Datele tale: ${merged.full_name} — ${formatRomanianDate(merged.meeting_date!)}, ora ${merged.meeting_time}`,
        bookingError: true,
        bookingState: merged,
      });
    }

    // ── Răspuns conversațional: modelul formulează DOAR întrebarea următoare ──
    const filteredHistory = (history as { role: string; content: string }[])
      .filter(m => m.role === 'user' || m.role === 'assistant')
      .slice(-14)
      .map(m => ({ role: m.role, content: cleanResponse(m.content) }))
      .filter(m => m.content);

    // Tokenul de selecție a orei nu e limbaj natural — îl traducem, ca modelul
    // să nu îl repete în răspuns sau să îl interpreteze greșit.
    const slotMatch = message.match(SLOT_TOKEN_RE);
    const userContent = slotMatch
      ? `Am ales ${formatRomanianDate(slotMatch[2])}, ora ${slotMatch[1]}.`
      : message.trim();

    const messages = [
      { role: 'system', content: `${BASE_SYSTEM_PROMPT}\n\n${buildTurnInstruction(merged, missing)}` },
      ...filteredHistory,
      { role: 'user', content: userContent },
    ];

    const llmResponse = cleanResponse(await callGroq(messages, apiKey));

    return NextResponse.json({
      response: llmResponse || 'Îmi poți spune mai multe? 😊',
      bookingState: merged,
    });

  } catch (error: any) {
    console.error('[CHAT LLM] Eroare:', error?.message);
    return NextResponse.json({
      response: `Am o problemă de conexiune. Încearcă din nou sau sună-ne la ${CLINIC_PHONE}. 😊`,
    });
  }
}
