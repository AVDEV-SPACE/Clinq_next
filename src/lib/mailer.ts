// src/lib/mailer.ts
//
// Transport unic de email pentru toate rutele de notificări.
//
// DE CE EXISTĂ
// Rutele trimiteau direct prin SMTP-ul Gmail, cu parola de aplicație din
// `GMAIL_APP_PASSWORD`. Parola a fost revocată (Google răspunde
// `535-5.7.8 Username and Password not accepted`), `transporter.verify()` pica
// înainte de orice trimitere și NICIUN email de programare nu mai pleca — nici
// către pacient, nici către clinică. Parolele de aplicație Gmail devin invalide
// la fiecare schimbare de parolă sau setare 2FA, deci un singur transport SMTP
// e o bază fragilă pentru notificări tranzacționale.
//
// Acum se încearcă pe rând fiecare transport configurat, până reușește unul.
// Ordinea implicită (suprascrisă cu `MAIL_TRANSPORT_ORDER=resend,smtp`):
//
//   1. Resend      — RESEND_KEY. Atenție: fără un domeniu verificat la
//                    resend.com/domains, Resend trimite DOAR către adresa
//                    titularului de cont; pacienții primesc 403. După
//                    verificarea domeniului se setează RESEND_FROM.
//   2. SendGrid    — SENDGRID_API_KEY. Cheia e validă și expeditorul e verificat,
//                    dar contul e pe plan free cu 0 credite („Maximum credits
//                    exceeded"), deci nu livrează până la un plan plătit.
//   3. SMTP Gmail  — GMAIL_APP_PASSWORD / EMAIL_PASS. Cea mai ieftină reparație:
//                    o parolă de aplicație nouă din myaccount.google.com.
//
// Dacă toate eșuează, aruncăm cu motivele reunite, ca ruta apelantă să poată
// raporta exact ce a refuzat fiecare transport — nu doar „a eșuat”.

import nodemailer from 'nodemailer';
import sgMail from '@sendgrid/mail';

const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
const RESEND_KEY = process.env.RESEND_KEY || process.env.RESEND_API_KEY;

/** Expeditorul implicit al platformei (SendGrid / SMTP). */
export const FROM_EMAIL =
  process.env.SENDGRID_FROM_EMAIL || process.env.EMAIL_FROM_ADDRESS || '';

/** Adresa pe care o citește clinica pentru notificările interne. */
export const CLINIC_EMAIL = process.env.EMAIL_FROM_ADDRESS || FROM_EMAIL;

/* `onboarding@resend.dev` e adresa de test a Resend — merge fără domeniu
   verificat, dar numai către titularul contului. Se înlocuiește cu o adresă de
   pe domeniul propriu imediat ce acesta e verificat. */
const RESEND_FROM = process.env.RESEND_FROM || 'onboarding@resend.dev';

if (SENDGRID_API_KEY) sgMail.setApiKey(SENDGRID_API_KEY);

export interface MailInput {
  to: string;
  subject: string;
  html: string;
  fromName?: string;
  replyTo?: string;
}

export type Transport = 'resend' | 'sendgrid' | 'smtp';

const DEFAULT_ORDER: Transport[] = ['resend', 'sendgrid', 'smtp'];

function transportOrder(): Transport[] {
  const raw = process.env.MAIL_TRANSPORT_ORDER;
  if (!raw) return DEFAULT_ORDER;
  const parsed = raw
    .split(',')
    .map(t => t.trim().toLowerCase())
    .filter((t): t is Transport => DEFAULT_ORDER.includes(t as Transport));
  return parsed.length ? parsed : DEFAULT_ORDER;
}

/** Transportul SMTP e leneș: fără credențiale nici nu are rost creat. */
let smtpTransporter: nodemailer.Transporter | null = null;
function getSmtpTransporter() {
  const pass = process.env.GMAIL_APP_PASSWORD || process.env.EMAIL_PASS;
  const user = process.env.EMAIL_FROM_ADDRESS || FROM_EMAIL;
  if (!pass || !user) return null;
  if (!smtpTransporter) {
    smtpTransporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: { user, pass },
      pool: true,
      maxConnections: 3,
    });
  }
  return smtpTransporter;
}

/* Resend se apelează direct prin REST: are un singur endpoint, iar pachetul
   `resend` ar fi o dependență nouă doar pentru un `fetch`. */
async function sendViaResend({ to, subject, html, fromName, replyTo }: MailInput) {
  if (!RESEND_KEY) throw new Error('RESEND_KEY lipsă');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: `${fromName || 'Clinica Dentaal'} <${RESEND_FROM}>`,
      to: [to],
      subject,
      html,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error((body as any)?.message || `HTTP ${res.status}`);
  }
}

async function sendViaSendGrid({ to, subject, html, fromName, replyTo }: MailInput) {
  if (!SENDGRID_API_KEY) throw new Error('SENDGRID_API_KEY lipsă');
  if (!FROM_EMAIL) throw new Error('SENDGRID_FROM_EMAIL / EMAIL_FROM_ADDRESS lipsă');
  try {
    await sgMail.send({
      to,
      from: { email: FROM_EMAIL, name: fromName || 'Clinica Dentaal' },
      subject,
      html,
      ...(replyTo ? { replyTo } : {}),
    });
  } catch (err: any) {
    // SendGrid împachetează motivul real în response.body.errors — fără el,
    // mesajul e doar „Bad Request" și nu spune ce a fost refuzat.
    const detail = err?.response?.body?.errors?.map((e: any) => e.message).join('; ');
    throw new Error(detail || err?.message || 'eroare necunoscută');
  }
}

async function sendViaSmtp({ to, subject, html, fromName, replyTo }: MailInput) {
  const transporter = getSmtpTransporter();
  if (!transporter) throw new Error('neconfigurat (lipsește GMAIL_APP_PASSWORD / EMAIL_PASS sau EMAIL_FROM_ADDRESS)');
  const user = process.env.EMAIL_FROM_ADDRESS || FROM_EMAIL;
  await transporter.sendMail({
    from: `"${fromName || 'Clinica Dentaal'}" <${user}>`,
    to,
    subject,
    html,
    ...(replyTo ? { replyTo } : {}),
  });
}

const SENDERS: Record<Transport, (input: MailInput) => Promise<void>> = {
  resend: sendViaResend,
  sendgrid: sendViaSendGrid,
  smtp: sendViaSmtp,
};

/** True dacă transportul are credențiale — evită încercări garantat inutile. */
export function isTransportConfigured(t: Transport): boolean {
  if (t === 'resend') return !!RESEND_KEY;
  if (t === 'sendgrid') return !!SENDGRID_API_KEY;
  return !!(process.env.GMAIL_APP_PASSWORD || process.env.EMAIL_PASS);
}

/**
 * Trimite un email prin primul transport care reușește.
 * @returns numele transportului care a livrat — util în răspunsurile de diagnostic.
 */
export async function sendMail(input: MailInput): Promise<Transport> {
  const errors: string[] = [];

  for (const t of transportOrder()) {
    if (!isTransportConfigured(t)) {
      errors.push(`${t}: neconfigurat`);
      continue;
    }
    try {
      await SENDERS[t](input);
      return t;
    } catch (err: any) {
      errors.push(`${t}: ${err?.message}`);
    }
  }

  throw new Error(errors.join(' | '));
}

/** True dacă măcar un transport are credențiale — folosit de handlerele GET de status. */
export function isMailerConfigured(): boolean {
  return DEFAULT_ORDER.some(isTransportConfigured);
}