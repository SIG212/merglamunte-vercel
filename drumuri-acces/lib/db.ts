import { neon } from '@neondatabase/serverless';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL nu e setat (.env.local lipsă sau neconfigurat).');
}

// Driverul serverless Neon (HTTP, nu TCP) — ideal pentru Vercel serverless
// functions, nu are nevoie de connection pooling manual pentru query-uri
// scurte/ocazionale precum cele din acest feature.
export const sql = neon(process.env.DATABASE_URL);
