// src/lib/db.ts
import { neon } from '@neondatabase/serverless';

if (!process.env.DATABASE_URL) {
  // La build (Collecting page data) modulul e evaluat static — nu aruncăm
  // eroare aici ca să nu crape build-ul; doar avertizăm.
  console.warn('⚠️  Lipsește DATABASE_URL din variabilele de mediu.');
}

export const sql = neon(process.env.DATABASE_URL || '');