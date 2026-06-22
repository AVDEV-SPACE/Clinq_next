// lib/neon-server.ts
import { neon } from '@neondatabase/serverless';

// ✅ Server-side Neon client
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('Lipsește DATABASE_URL în .env');
}

export const sql = neon(databaseUrl);