// src/lib/chatStore.ts
//
// Persistența conversațiilor din ChatWidget (Neon). Totul de aici este
// best-effort: dacă baza de date nu răspunde, chatul trebuie să funcționeze mai
// departe — transcriptul e util, dar nu e critic pentru pacient.
import { sql } from '@/lib/neon-server';

/**
 * Tabelele se creează la prima utilizare, o singură dată per proces. Alternativa
 * (un script de migrare rulat manual) ar fi însemnat că pe un mediu proaspăt
 * chatul pare că merge, dar pierde tot istoricul în tăcere.
 */
let ensured: Promise<void> | null = null;

function ensureTables(): Promise<void> {
  if (!ensured) {
    ensured = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS chat_sessions (
          id            SERIAL PRIMARY KEY,
          session_id    TEXT UNIQUE NOT NULL,
          status        TEXT NOT NULL DEFAULT 'active',
          client_name   TEXT,
          client_email  TEXT,
          client_phone  TEXT,
          service       TEXT,
          booked        BOOLEAN NOT NULL DEFAULT false,
          started_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
          ended_at      TIMESTAMPTZ
        )
      `;
      /* `CREATE TABLE IF NOT EXISTS` nu completează un tabel deja existent, iar
         `chat_sessions` a fost creată într-o versiune mai veche, fără coloanele
         de mai jos. Fără ALTER-uri, INSERT-urile de aici eșuau în tăcere (totul
         e best-effort) și tabelul rămânea gol, deși mesajele se salvau. */
      await sql`ALTER TABLE chat_sessions ADD COLUMN IF NOT EXISTS status      TEXT NOT NULL DEFAULT 'active'`;
      await sql`ALTER TABLE chat_sessions ADD COLUMN IF NOT EXISTS client_name TEXT`;
      await sql`ALTER TABLE chat_sessions ADD COLUMN IF NOT EXISTS service     TEXT`;
      await sql`ALTER TABLE chat_sessions ADD COLUMN IF NOT EXISTS booked      BOOLEAN NOT NULL DEFAULT false`;
      await sql`
        CREATE TABLE IF NOT EXISTS chat_messages (
          id          SERIAL PRIMARY KEY,
          session_id  TEXT NOT NULL,
          role        TEXT NOT NULL,
          content     TEXT NOT NULL,
          created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
        )
      `;
      await sql`CREATE INDEX IF NOT EXISTS idx_chat_messages_session ON chat_messages(session_id)`;
    })().catch(err => {
      // Resetăm, ca o eroare tranzitorie de rețea să nu blocheze definitiv salvările.
      ensured = null;
      throw err;
    });
  }
  return ensured;
}

export async function startSession(sessionId: string): Promise<void> {
  await ensureTables();
  await sql`
    INSERT INTO chat_sessions (session_id, status)
    VALUES (${sessionId}, 'active')
    ON CONFLICT (session_id) DO NOTHING
  `;
}

export async function endSession(sessionId: string): Promise<void> {
  await ensureTables();
  await sql`
    UPDATE chat_sessions
    SET status = 'ended', ended_at = now()
    WHERE session_id = ${sessionId} AND status <> 'booked'
  `;
}

export async function markSessionBooked(sessionId: string): Promise<void> {
  await ensureTables();
  await sql`
    UPDATE chat_sessions
    SET status = 'booked', booked = true, ended_at = COALESCE(ended_at, now())
    WHERE session_id = ${sessionId}
  `;
}

export async function saveMessage(sessionId: string, role: string, content: string): Promise<void> {
  await ensureTables();
  await sql`
    INSERT INTO chat_messages (session_id, role, content)
    VALUES (${sessionId}, ${role}, ${content})
  `;
}

export interface ChatContact {
  clientName?: string;
  clientEmail?: string;
  clientPhone?: string;
  service?: string;
}

/**
 * Salvează datele oferite de pacient pe parcursul conversației. `COALESCE` cu
 * valoarea nouă pe prima poziție: ultima informație spusă câștigă, dar un câmp
 * încă necunoscut nu șterge unul deja completat.
 */
export async function saveChatContact(sessionId: string, contact: ChatContact): Promise<void> {
  await ensureTables();
  await sql`
    INSERT INTO chat_sessions (session_id, client_name, client_email, client_phone, service)
    VALUES (${sessionId}, ${contact.clientName ?? null}, ${contact.clientEmail ?? null},
            ${contact.clientPhone ?? null}, ${contact.service ?? null})
    ON CONFLICT (session_id) DO UPDATE SET
      client_name  = COALESCE(EXCLUDED.client_name,  chat_sessions.client_name),
      client_email = COALESCE(EXCLUDED.client_email, chat_sessions.client_email),
      client_phone = COALESCE(EXCLUDED.client_phone, chat_sessions.client_phone),
      service      = COALESCE(EXCLUDED.service,      chat_sessions.service)
  `;
}
