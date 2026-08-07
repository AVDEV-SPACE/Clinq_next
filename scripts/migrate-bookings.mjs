// One-time migration: creates the `dental_bookings` table used by /api/submit-booking and /api/get-booked-times.
// Named distinctly from the pre-existing `bookings` table in this Neon DB (used by a different, unrelated app/CRM).
// Run with: node scripts/migrate-bookings.mjs
import { neon } from '@neondatabase/serverless';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envContent = readFileSync(path.join(__dirname, '..', '.env'), 'utf8');
const match = envContent.match(/^DATABASE_URL=(.+)$/m);
if (!match) throw new Error('DATABASE_URL not found in .env');
const databaseUrl = match[1].trim();

const sql = neon(databaseUrl);

await sql`
  CREATE TABLE IF NOT EXISTS dental_bookings (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    service TEXT NOT NULL,
    date DATE NOT NULL,
    time TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )
`;

await sql`CREATE INDEX IF NOT EXISTS idx_dental_bookings_date ON dental_bookings(date)`;

const result = await sql`
  SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'dental_bookings' ORDER BY ordinal_position
`;
console.log('dental_bookings table ready:');
console.table(result);
