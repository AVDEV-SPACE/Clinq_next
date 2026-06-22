// src/lib/neonClient.js
import { neon } from '@neondatabase/serverless'

const databaseUrl = process.env.DATABASE_URL

if (!databaseUrl) {
  throw new Error('Lipsește DATABASE_URL în .env')
}

export const sql = neon(databaseUrl)