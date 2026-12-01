'use server';

import { sql } from './db';
import { verifyTurnstile } from './turnstile';
import type { Vehicul, Rezultat } from './types';

export async function addLike(drumId: number) {
  // Fără auth: contor decorativ, risc scăzut — fără protecție specială
  // (decis explicit: evităm fingerprint/rate-limit ca overkill la lansare).
  await sql`insert into likes (drum_id) values (${drumId})`;
}

export async function addComentariu(drumId: number, text: string, turnstileToken: string | null) {
  const trimmed = text.trim();
  if (!trimmed) return { ok: false, error: 'Comentariul este gol.' };
  if (trimmed.length > 1000) return { ok: false, error: 'Comentariul este prea lung.' };

  const verified = await verifyTurnstile(turnstileToken);
  if (!verified) return { ok: false, error: 'Verificare anti-spam eșuată. Încearcă din nou.' };

  await sql`
    insert into comentarii (drum_id, text, approved)
    values (${drumId}, ${trimmed}, false)
  `;
  return { ok: true };
}

export async function addVerificare(params: {
  drumId: number;
  dataParcurgere: string; // yyyy-mm-dd
  vehicul: Vehicul;
  rezultat: Rezultat;
  comentariu?: string;
  turnstileToken: string | null;
}) {
  const verified = await verifyTurnstile(params.turnstileToken);
  if (!verified) return { ok: false, error: 'Verificare anti-spam eșuată. Încearcă din nou.' };

  await sql`
    insert into verificari_drum (drum_id, data_parcurgere, vehicul, rezultat, comentariu, approved)
    values (
      ${params.drumId}, ${params.dataParcurgere}, ${params.vehicul}, ${params.rezultat},
      ${params.comentariu?.trim() || null}, false
    )
  `;
  return { ok: true };
}

export async function addPropunere(params: {
  masivId: number | null;
  numePropus: string;
  punctStart?: string;
  punctFinal?: string;
  descriere?: string;
  contact?: string;
  turnstileToken: string | null;
}) {
  const nume = params.numePropus.trim();
  if (!nume) return { ok: false, error: 'Numele drumului este obligatoriu.' };

  const verified = await verifyTurnstile(params.turnstileToken);
  if (!verified) return { ok: false, error: 'Verificare anti-spam eșuată. Încearcă din nou.' };

  await sql`
    insert into propuneri_drumuri (masiv_id, nume_propus, punct_start, punct_final, descriere, contact, status)
    values (
      ${params.masivId}, ${nume}, ${params.punctStart || null}, ${params.punctFinal || null},
      ${params.descriere || null}, ${params.contact || null}, 'pending'
    )
  `;
  return { ok: true };
}
