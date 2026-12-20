/**
 * Logica de programare folosită de ChatWidget — sursa unică de adevăr, partajată
 * între widget (parsare zi/oră din mesaj, înainte de a afișa sloturile),
 * /api/available-slots (ce ore sunt libere) și /api/chat/llm (colectarea restului
 * câmpurilor + crearea rezervării).
 *
 * Toate funcțiile de aici sunt pure (fără DB, fără fetch), ca să poată fi folosite
 * și pe client, și pe server.
 */

export interface BookingState {
  full_name?: string;
  email?: string;
  phone?: string;
  service_desired?: string;
  meeting_date?: string;   // YYYY-MM-DD
  meeting_time?: string;   // HH:MM
  booked?: boolean;
}

export type RequiredField =
  | 'service_desired' | 'meeting_date' | 'meeting_time'
  | 'full_name' | 'phone' | 'email';

/**
 * Ordinea contează: este exact ordinea în care asistentul cere informațiile.
 * Serviciul și ziua vin primele pentru că pacientul le spune oricum din prima
 * („vreau un implant joi"); datele de contact se cer la final, după ce ora e
 * fixată — altfel pare un formular, nu o conversație.
 */
export const REQUIRED_FIELDS: RequiredField[] = [
  'service_desired', 'meeting_date', 'meeting_time', 'full_name', 'phone', 'email',
];

// Cum ceri fiecare câmp — instrucțiune dată modelului, ca să nu improvizeze.
export const FIELD_PROMPTS: Record<RequiredField, string> = {
  service_desired: 'pentru ce tratament vrea programarea (consultație, implant, fațete, ortodonție, albire, urgență, detartraj etc.)',
  meeting_date:    'în ce zi îi convine — NATURAL, fără să ceri vreun format (ex: "Ce zi ți-ar conveni?")',
  meeting_time:    'la ce oră îi convine în ziua aleasă',
  full_name:       'numele complet (ex: "Cu cine am plăcerea? Îmi spui numele tău complet?")',
  phone:           'numărul de telefon — OBLIGATORIU, nu spune că e opțional (ex: "Îmi lași un număr de telefon pentru confirmare?")',
  email:           'adresa de email (ex: "Pe ce adresă de email îți trimit confirmarea?")',
};

export const FIELD_LABELS: Record<string, string> = {
  service_desired: 'Serviciu dorit',
  meeting_date: 'Data',
  meeting_time: 'Ora',
  full_name: 'Nume',
  phone: 'Telefon',
  email: 'Email',
};

//? ─── PROGRAMUL CLINICII ──────────────────────────────────────────────────────

/**
 * Program cabinet, pe zi a săptămânii (0 = duminică). Aceleași intervale ca în
 * formularul din /Prog-custom — dacă se schimbă programul, se schimbă în ambele
 * locuri.
 */
export const SCHEDULE: Record<number, { start: string; end: string } | null> = {
  0: null,                              // Duminică — închis
  1: { start: '14:00', end: '19:00' },  // Luni
  2: { start: '09:00', end: '13:00' },  // Marți
  3: { start: '14:00', end: '19:00' },  // Miercuri
  4: { start: '09:00', end: '21:00' },  // Joi
  5: { start: '09:00', end: '13:00' },  // Vineri
  6: null,                              // Sâmbătă — închis
};

export const SCHEDULE_SUMMARY =
  'Luni și Miercuri 14:00–19:00, Marți și Vineri 09:00–13:00, Joi 09:00–21:00. Sâmbătă și Duminică închis.';

/** Cea mai devreme / cea mai târzie oră din tot programul — folosit la parsarea orei. */
const EARLIEST_HOUR = 9;
const LATEST_HOUR = 21;

/** Toate sloturile de 30 de minute posibile într-o zi dată (fără a ține cont de rezervări). */
export function slotsForDate(iso: string): string[] {
  const day = parseLocalDate(iso)?.getDay();
  if (day === undefined) return [];
  const schedule = SCHEDULE[day];
  if (!schedule) return [];

  const slots: string[] = [];
  let [h, m] = schedule.start.split(':').map(Number);
  const [endH, endM] = schedule.end.split(':').map(Number);
  while (h < endH || (h === endH && m < endM)) {
    slots.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`);
    m += 30;
    if (m >= 60) { m = 0; h++; }
  }
  return slots;
}

export function isClinicOpen(iso: string): boolean {
  const day = parseLocalDate(iso)?.getDay();
  return day !== undefined && SCHEDULE[day] !== null;
}

//? ─── DATE / ORĂ ──────────────────────────────────────────────────────────────

/**
 * Construiește un Date LOCAL dintr-un `YYYY-MM-DD`. `new Date("2026-08-10")` este
 * interpretat ca UTC, deci în România (UTC+2/+3) ar putea cădea pe ziua greșită
 * la comparații de tip „e în trecut?".
 */
export function parseLocalDate(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso?.trim() ?? '');
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return isNaN(d.getTime()) ? null : d;
}

/**
 * Formatare locală a datei. `toISOString()` NU poate fi folosit aici: pe un Date
 * la miezul nopții locale întoarce ziua precedentă, deci „joi" ajungea salvat
 * ca miercuri.
 */
export function toLocalISODate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatRomanianDate(iso: string): string {
  const d = parseLocalDate(iso);
  if (!d) return iso;
  return d.toLocaleDateString('ro-RO', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });
}

/**
 * Zilele săptămânii, inclusiv forma articulată — „joia viitoare", „lunea", „marțea".
 * Fără ea, `wordRe` respingea exact aceste forme (lookahead-ul `(?!\p{L})` cădea
 * pe „a" final din „joia"), deci un mesaj perfect firesc precum „joia viitoare
 * la ora 14" nu producea nicio dată. Restul fluxului se bloca apoi în cascadă:
 * serverul continua să ceară ziua, iar modelul improviza confirmări false.
 * „duminică" și „sâmbătă" erau deja acoperite, formele lor articulate fiind
 * identice cu variantele fără diacritice.
 */
const WEEKDAYS: Record<string, number> = {
  'duminic[ăa]': 0,
  'lunea|luni': 1,
  'mar[țţt]ea|mar[țţt]i': 2,
  'miercurea|miercuri': 3,
  'joia|joi': 4,
  'vinerea|vineri': 5,
  's[âa]mb[ăa]t[ăa]': 6,
};

/**
 * Delimitator de cuvânt care funcționează și cu diacritice. `\b` nu poate fi
 * folosit aici: în JS, `ă`/`â`/`ț` NU sunt caractere „word", deci `\bduminică\b`
 * nu s-ar potrivi niciodată pe „duminică " — exact zilele scrise corect ar fi
 * fost ignorate.
 */
function wordRe(pattern: string): RegExp {
  return new RegExp(`(?<!\\p{L})(?:${pattern})(?!\\p{L})`, 'u');
}

const MONTHS: Record<string, number> = {
  'ianuarie': 0, 'februarie': 1, 'martie': 2, 'aprilie': 3,
  'mai': 4, 'iunie': 5, 'iulie': 6, 'august': 7,
  'septembrie': 8, 'octombrie': 9, 'noiembrie': 10, 'decembrie': 11,
};

/**
 * Extrage o dată din limbaj natural românesc. Întoarce YYYY-MM-DD sau null.
 * Include intenționat și weekendul: e mai bine să detectăm „sâmbătă" și să
 * răspundem că e închis, decât să ignorăm mesajul și să reîntrebăm ziua.
 */
export function extractDateFromText(msg: string, now: Date = new Date()): string | null {
  const lower = msg.toLowerCase();
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);

  if (/\bpoim[âa]ine\b/.test(lower)) {
    const d = new Date(today); d.setDate(today.getDate() + 2);
    return toLocalISODate(d);
  }
  if (/\bm[âa]ine\b/.test(lower)) {
    const d = new Date(today); d.setDate(today.getDate() + 1);
    return toLocalISODate(d);
  }
  if (/\b(azi|ast[ăa]zi)\b/.test(lower)) {
    return toLocalISODate(today);
  }

  /* dd.mm(.yyyy) / dd-mm(-yyyy) / dd/mm(/yyyy).
     Lookbehind-ul exclude „la 10.30" / „ora 10.30" — altfel o oră scrisă cu punct
     ar fi citită ca 10 martie. */
  const numeric = lower.match(/(?<!(?:ora|orele|la)\s{0,3})\b(\d{1,2})[./-](\d{1,2})(?:[./-](\d{2,4}))?\b/);
  if (numeric) {
    const day = Number(numeric[1]);
    const month = Number(numeric[2]) - 1;
    let year = numeric[3] ? Number(numeric[3]) : today.getFullYear();
    if (year < 100) year += 2000;
    if (day >= 1 && day <= 31 && month >= 0 && month <= 11) {
      let d = new Date(year, month, day);
      if (!numeric[3] && d < today) d = new Date(year + 1, month, day);
      if (d.getMonth() === month && d.getDate() === day) return toLocalISODate(d);
    }
  }

  for (const [pattern, dow] of Object.entries(WEEKDAYS)) {
    if (wordRe(pattern).test(lower)) {
      let diff = dow - today.getDay();
      if (diff <= 0) diff += 7; // întotdeauna următoarea apariție a zilei
      const d = new Date(today);
      d.setDate(today.getDate() + diff);
      return toLocalISODate(d);
    }
  }

  for (const [mName, mIdx] of Object.entries(MONTHS)) {
    const m = msg.match(new RegExp(`(\\d{1,2})\\s+${mName}(?:\\s+(\\d{4}))?`, 'i'));
    if (m) {
      const day = parseInt(m[1], 10);
      const year = m[2] ? parseInt(m[2], 10) : today.getFullYear();
      let d = new Date(year, mIdx, day);
      if (d < today) d = new Date(year + 1, mIdx, day);
      return toLocalISODate(d);
    }
  }

  return null;
}

/**
 * Marcaje de după-amiază. Nu tratăm deloc „am"/„dimineața": „am" e verb uzual în
 * română („am nevoie", „am ales ora 14") și ar produce false pozitive, iar
 * clinica oricum nu deschide înainte de 9, deci orele de dimineață valide
 * (9–12) nu au nevoie de dezambiguizare.
 */
const PM_HINT = 'pm|p\\.m\\.|seara|dup[ăa][\\s-]*(?:amiaz[ăa]|mas[ăa]|pr[âa]nz)';

/**
 * Extrage ora dintr-un mesaj („la ora 14:00", „joi la 14", „14:30", „de 14 pm").
 * Cere un indiciu — cuvânt cheie, forma HH:MM sau un marcaj de după-amiază —
 * altfel un număr de telefon sau o zi din lună ar fi confundate cu o oră.
 *
 * `allowBareHour` se activează doar când asistentul tocmai a cerut ora: atunci
 * un mesaj care începe cu un număr („14") este răspunsul la acea întrebare.
 * Fără el, pacientul care răspundea scurt „14" rămânea blocat, iar modelul
 * relua întrebarea sau inventa un răspuns.
 */
export function extractTimeFromText(
  msg: string,
  opts: { allowBareHour?: boolean } = {},
): string | null {
  const patterns = [
    /(?:ora|orele|la)\s*(?<!\d)(\d{1,2})(?:[:.](\d{2}))?(?!\d)/i,
    /(?<!\d)(\d{1,2}):(\d{2})(?!\d)/,
    // Oră urmată de un marcaj explicit de după-amiază — „de 14 pm", „3 după-masa".
    new RegExp(`(?<!\\d)(\\d{1,2})(?:[:.](\\d{2}))?\\s*(?:${PM_HINT})`, 'i'),
  ];
  if (opts.allowBareHour) {
    patterns.push(/^\s*(?<!\d)(\d{1,2})(?:[:.](\d{2}))?(?!\d)/);
  }

  const hasPmHint = new RegExp(PM_HINT, 'i').test(msg);

  for (const re of patterns) {
    const m = msg.match(re);
    if (!m) continue;
    let hour = parseInt(m[1], 10);
    const minutes = m[2] ? parseInt(m[2], 10) : 0;
    if (minutes !== 0 && minutes !== 30) continue;

    /* Cabinetul nu deschide înainte de 9, deci o oră între 1 și 8 nu poate fi
       decât din a doua parte a zilei: „la 2" înseamnă 14:00, nu 02:00. Înainte,
       aceste ore — printre cele mai cerute — erau respinse tăcut. */
    if (hour >= 1 && hour <= 8) hour += 12;
    else if (hasPmHint && hour < 12) hour += 12;

    if (hour < EARLIEST_HOUR || hour > LATEST_HOUR) continue;
    return `${String(hour).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
  }
  return null;
}

//? ─── SERVICII ────────────────────────────────────────────────────────────────

/** Serviciile din formularul de programare — aceleași valori ajung în DB. */
export const SERVICES = [
  'Programare inițială',
  'Implant dentar',
  'Fațete E-max',
  'Ortodonție invizibilă',
  'Albire dentară',
  'Urgență dentară',
] as const;

export function detectService(text: string): string | null {
  const t = text.toLowerCase();
  if (/urgen[țţt]|durere|m[ăa] doare|abces|umflat|s[âa]nger/.test(t)) return 'Urgență dentară';
  if (/implant|all-?on|edenta/.test(t)) return 'Implant dentar';
  if (/fa[țţt]et|e-?max|coroan|zirconi|estetic/.test(t)) return 'Fațete E-max';
  if (/ortodon[țţt]|aparat dentar|invisalign|invizibil|alini/.test(t)) return 'Ortodonție invizibilă';
  if (/albire|albit|zoom|blanchi/.test(t)) return 'Albire dentară';
  if (/detartraj|air ?flow|igieniz|cur[ăa][țţt]are|piatr[ăa]|parodont|canal|endodon|plomb|carie|extrac/.test(t))
    return 'Programare inițială';
  if (/consulta[țţt]|control|verificare|programare/.test(t)) return 'Programare inițială';
  return null;
}

//? ─── CÂMPURI ─────────────────────────────────────────────────────────────────

const NAME_PREFIX = /^(?:m[ăa]\s+numesc|numele\s+meu\s+(?:este|e)|sunt|eu\s+sunt|este|e)\s+/i;

/** Acceptă textul drept nume doar dacă chiar arată a nume — altfel îl ignoră și modelul reîntreabă. */
function parseName(raw: string): string | undefined {
  const cleaned = raw.trim().replace(NAME_PREFIX, '').replace(/[.!?]+$/, '').trim();
  if (!cleaned || cleaned.length > 60) return undefined;
  if (/[\d@]/.test(cleaned)) return undefined;
  if (cleaned.split(/\s+/).length > 5) return undefined;
  if (/\?|nu\s|vreau|poate|cum|c[âa]nd|unde/i.test(cleaned)) return undefined;
  return cleaned;
}

const EMAIL_RE = /[^\s@]+@[^\s@]+\.[a-z]{2,}/i;
// Fix/mobil românesc, cu sau fără prefix internațional, cu separatori uzuali.
const PHONE_RE = /(?:\+?4?0|\+\d{1,3})[\s.-]?(?:\d[\s.-]?){8,11}\d/;

export function extractEmail(text: string): string | undefined {
  return text.match(EMAIL_RE)?.[0]?.toLowerCase();
}

export function extractPhone(text: string): string | undefined {
  const m = text.match(PHONE_RE);
  if (!m) return undefined;
  const digits = m[0].replace(/[\s.-]/g, '');
  // 10 cifre (07xx xxx xxx) sau 11-13 cu prefix internațional
  return digits.replace(/\D/g, '').length >= 9 ? digits : undefined;
}

/** Selecția de slot trimisă de widget: [USER_SELECTED_TIME:HH:MM date:YYYY-MM-DD] */
export const SLOT_TOKEN_RE = /\[USER_SELECTED_TIME:(\d{2}:\d{2})\s+date:(\d{4}-\d{2}-\d{2})\]/;

/**
 * Citește din mesajul userului tot ce se poate deduce cu certitudine.
 * `expecting` = câmpul cerut de asistent la tura precedentă; doar pentru el
 * interpretăm textul liber ca răspuns (nume, serviciu).
 */
export function extractFields(
  message: string,
  expecting?: RequiredField,
  transcript?: string,
): Partial<BookingState> {
  const found: Partial<BookingState> = {};

  const slot = message.match(SLOT_TOKEN_RE);
  if (slot) {
    found.meeting_time = slot[1];
    found.meeting_date = slot[2];
  }

  const email = extractEmail(message);
  if (email) found.email = email;

  const phone = extractPhone(message);
  if (phone) found.phone = phone;

  if (expecting === 'full_name') {
    const name = parseName(message);
    if (name) found.full_name = name;
  }

  if (expecting === 'service_desired') {
    const service = detectService(message) ?? (message.trim().length <= 80 ? message.trim() : undefined);
    if (service) found.service_desired = service;
  } else if (!found.service_desired && transcript) {
    // Tratamentul se deduce din tot ce a scris pacientul până acum — de multe ori
    // reiese din primul mesaj și nu mai are rost să fie întrebat.
    const inferred = detectService(transcript);
    if (inferred) found.service_desired = inferred;
  }

  if (!found.meeting_date) {
    const date = extractDateFromText(message);
    if (date) found.meeting_date = date;
  }
  if (!found.meeting_time && (expecting === 'meeting_time' || found.meeting_date)) {
    const time = extractTimeFromText(message, { allowBareHour: expecting === 'meeting_time' });
    if (time) found.meeting_time = time;
  }

  return found;
}

export function nextMissingField(state: BookingState): RequiredField | undefined {
  return REQUIRED_FIELDS.find(f => !state[f]);
}

export function isBookingComplete(state: BookingState): boolean {
  return nextMissingField(state) === undefined;
}
