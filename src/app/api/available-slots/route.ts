// src/app/api/available-slots/route.ts
//
// Orele libere dintr-o zi, pentru ChatWidget. Spre deosebire de /api/get-booked-times
// (care întoarce doar orele ocupate brute, iar formularul din /Prog-custom face restul
// calculului pe client), aici întoarcem direct sloturile *disponibile*: chatul nu are
// un formular care să știe programul cabinetului.
import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/neon-server';
import {
  SCHEDULE, SCHEDULE_SUMMARY, slotsForDate, isClinicOpen,
  toLocalISODate, parseLocalDate, formatRomanianDate,
} from '@/lib/chatBooking';

/** Următoarele zile în care cabinetul e deschis, pentru sugestii. */
function nextOpenDays(limit = 3, excludeDate?: string): { date: string; formatted: string }[] {
  const out: { date: string; formatted: string }[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let offset = 1; offset <= 30 && out.length < limit; offset++) {
    const d = new Date(today);
    d.setDate(today.getDate() + offset);
    if (SCHEDULE[d.getDay()] === null) continue;
    const iso = toLocalISODate(d);
    if (iso === excludeDate) continue;
    out.push({ date: iso, formatted: formatRomanianDate(iso) });
  }
  return out;
}

/** Sloturile de azi care au trecut deja (plus 30 de minute tampon) nu se mai oferă. */
function dropPastSlots(iso: string, slots: string[]): string[] {
  if (iso !== toLocalISODate(new Date())) return slots;
  const cutoff = new Date(Date.now() + 30 * 60 * 1000);
  return slots.filter(slot => {
    const [h, m] = slot.split(':').map(Number);
    const slotDate = new Date();
    slotDate.setHours(h, m, 0, 0);
    return slotDate > cutoff;
  });
}

export async function GET(request: NextRequest) {
  try {
    const date = request.nextUrl.searchParams.get('date');
    if (!date) {
      return NextResponse.json(
        { success: false, message: 'Spune-mi te rog o zi pentru programare.' },
        { status: 400 },
      );
    }

    const parsed = parseLocalDate(date);
    if (!parsed) {
      return NextResponse.json({
        success: false,
        message: 'Nu am înțeles data. Îmi poți spune, de exemplu, "mâine" sau "joi"?',
      }, { status: 400 });
    }
    const normalizedDate = toLocalISODate(parsed);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (parsed < today) {
      const suggestions = nextOpenDays(3);
      return NextResponse.json({
        success: false,
        date: normalizedDate,
        isPast: true,
        message: `Nu pot programa în trecut. Îți sugerez: ${suggestions.map(s => s.formatted).join(', ')}.`,
        nextSuggestions: suggestions,
      });
    }

    if (!isClinicOpen(normalizedDate)) {
      const suggestions = nextOpenDays(3, normalizedDate);
      return NextResponse.json({
        success: false,
        date: normalizedDate,
        isClosed: true,
        schedule: SCHEDULE_SUMMARY,
        message: `În ziua aceea cabinetul este închis. ${SCHEDULE_SUMMARY} Îți sugerez: ${suggestions.map(s => s.formatted).join(', ')}.`,
        nextSuggestions: suggestions,
      });
    }

    const allSlots = slotsForDate(normalizedDate);

    // Orele deja rezervate. `time` e TEXT în dental_bookings, dar poate fi salvat
    // ca "14:00" sau "14:00:00" (formularul trimite HH:MM, migrări vechi puteau
    // avea secunde) — normalizăm la HH:MM înainte de comparație.
    let busySlots: string[] = [];
    try {
      const rows = await sql`SELECT time FROM dental_bookings WHERE date = ${normalizedDate}::date`;
      busySlots = (rows as { time: string }[])
        .map(r => (r.time || '').trim().split(':').slice(0, 2).map(p => p.padStart(2, '0')).join(':'))
        .filter(t => /^\d{2}:\d{2}$/.test(t));
    } catch (dbError) {
      // Fără DB nu putem garanta că slotul e liber — nu oferim ore la nimereală.
      console.error('[AVAILABLE SLOTS] Eroare DB:', dbError);
      return NextResponse.json({
        success: false,
        date: normalizedDate,
        message: 'Nu am putut verifica disponibilitatea acum. Încearcă din nou în câteva momente.',
      });
    }

    const availableSlots = dropPastSlots(normalizedDate, allSlots.filter(s => !busySlots.includes(s)));
    const formattedDate = formatRomanianDate(normalizedDate);

    return NextResponse.json({
      success: true,
      date: normalizedDate,
      formattedDate,
      slots: availableSlots,
      busySlots,
      totalSlots: allSlots.length,
      availableCount: availableSlots.length,
      hasSlots: availableSlots.length > 0,
      message: availableSlots.length > 0
        ? `${formattedDate} avem ${availableSlots.length} ore disponibile.`
        : `${formattedDate} este complet rezervată.`,
      nextSuggestions: availableSlots.length === 0 ? nextOpenDays(3, normalizedDate) : [],
    });

  } catch (error) {
    console.error('[AVAILABLE SLOTS] Eroare:', error);
    return NextResponse.json({
      success: false,
      message: 'Am o problemă tehnică. Îmi poți spune din nou ziua dorită?',
    });
  }
}
