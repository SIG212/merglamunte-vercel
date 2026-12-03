'use server';

import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { sql } from './db';
import { ADMIN_COOKIE, adminTokenFor } from './admin-auth';

async function assertAdmin() {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE)?.value;
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw || !token || token !== (await adminTokenFor(pw))) {
    throw new Error('Neautorizat.');
  }
}

export async function adminLogin(password: string) {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return { ok: false, error: 'ADMIN_PASSWORD nu e configurat pe server.' };
  if (password !== pw) return { ok: false, error: 'Parolă greșită.' };

  const store = await cookies();
  store.set(ADMIN_COOKIE, await adminTokenFor(pw), {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 14, // 14 zile
    path: '/',
  });
  return { ok: true };
}

export async function adminLogout() {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
}

export interface PendingComentariu {
  id: number;
  text: string;
  createdAt: string;
  drumNumeStart: string;
  drumNumeFinal: string;
  masivNume: string;
}
export interface PendingPoza {
  id: number;
  url: string;
  createdAt: string;
  drumNumeStart: string;
  drumNumeFinal: string;
  masivNume: string;
}
export interface PendingVerificare {
  id: number;
  dataParcurgere: string;
  vehicul: string;
  rezultat: string;
  comentariu: string | null;
  createdAt: string;
  drumNumeStart: string;
  drumNumeFinal: string;
  masivNume: string;
}
export interface PendingPropunere {
  id: number;
  numePropus: string;
  punctStart: string | null;
  punctFinal: string | null;
  descriere: string | null;
  contact: string | null;
  createdAt: string;
}

export async function getPendingItems() {
  await assertAdmin();
  const [comentarii, poze, verificari, propuneri] = await Promise.all([
    sql`
      select c.id, c.text, c.created_at as "createdAt",
             d.nume_start as "drumNumeStart", d.nume_final as "drumNumeFinal", m.nume as "masivNume"
      from comentarii c
      join drumuri d on d.id = c.drum_id
      join masive m on m.id = d.masiv_id
      where not c.approved
      order by c.created_at desc
    `,
    sql`
      select p.id, p.url, p.created_at as "createdAt",
             d.nume_start as "drumNumeStart", d.nume_final as "drumNumeFinal", m.nume as "masivNume"
      from poze p
      join drumuri d on d.id = p.drum_id
      join masive m on m.id = d.masiv_id
      where not p.approved
      order by p.created_at desc
    `,
    sql`
      select v.id, v.data_parcurgere as "dataParcurgere", v.vehicul, v.rezultat, v.comentariu,
             v.created_at as "createdAt",
             d.nume_start as "drumNumeStart", d.nume_final as "drumNumeFinal", m.nume as "masivNume"
      from verificari_drum v
      join drumuri d on d.id = v.drum_id
      join masive m on m.id = d.masiv_id
      where not v.approved
      order by v.created_at desc
    `,
    sql`
      select id, nume_propus as "numePropus", punct_start as "punctStart",
             punct_final as "punctFinal", descriere, contact, created_at as "createdAt"
      from propuneri_drumuri
      where status = 'pending'
      order by created_at desc
    `,
  ]);

  return {
    comentarii: comentarii as unknown as PendingComentariu[],
    poze: poze as unknown as PendingPoza[],
    verificari: verificari as unknown as PendingVerificare[],
    propuneri: propuneri as unknown as PendingPropunere[],
  };
}

export async function moderateComentariu(id: number, approve: boolean) {
  await assertAdmin();
  if (approve) await sql`update comentarii set approved = true where id = ${id}`;
  else await sql`delete from comentarii where id = ${id}`;
  revalidatePath('/drumuri', 'layout');
  revalidatePath('/admin/drumuri-acces');
}

export async function moderatePoza(id: number, approve: boolean) {
  await assertAdmin();
  if (approve) await sql`update poze set approved = true where id = ${id}`;
  else await sql`delete from poze where id = ${id}`;
  revalidatePath('/drumuri', 'layout');
  revalidatePath('/admin/drumuri-acces');
}

export async function moderateVerificare(id: number, approve: boolean) {
  await assertAdmin();
  if (approve) await sql`update verificari_drum set approved = true where id = ${id}`;
  else await sql`delete from verificari_drum where id = ${id}`;
  revalidatePath('/drumuri', 'layout');
  revalidatePath('/admin/drumuri-acces');
}

export async function moderatePropunere(id: number, status: 'approved' | 'rejected') {
  await assertAdmin();
  await sql`update propuneri_drumuri set status = ${status} where id = ${id}`;
  revalidatePath('/admin/drumuri-acces');
}

export interface DrumSeoRow {
  id: number;
  masivSlug: string;
  masivNume: string;
  slug: string;
  numeStart: string;
  numeFinal: string;
  seoTitle: string | null;
  seoDescription: string | null;
}

export async function getDrumuriSeo(): Promise<DrumSeoRow[]> {
  await assertAdmin();
  const rows = await sql`
    select d.id, m.slug as "masivSlug", m.nume as "masivNume", d.slug,
           d.nume_start as "numeStart", d.nume_final as "numeFinal",
           d.seo_title as "seoTitle", d.seo_description as "seoDescription"
    from drumuri d
    join masive m on m.id = d.masiv_id
    where d.activ
    order by m.nume, d.nume_start
  `;
  return rows as unknown as DrumSeoRow[];
}

export async function updateDrumSeo(
  id: number,
  seoTitle: string,
  seoDescription: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  await assertAdmin();
  const title = seoTitle.trim() || null;
  const description = seoDescription.trim() || null;
  await sql`
    update drumuri
    set seo_title = ${title}, seo_description = ${description}
    where id = ${id}
  `;
  const row = (
    await sql`
      select m.slug as "masivSlug", d.slug from drumuri d join masive m on m.id = d.masiv_id
      where d.id = ${id}
    `
  )[0] as { masivSlug: string; slug: string } | undefined;
  if (row) revalidatePath(`/drumuri/${row.masivSlug}/${row.slug}`);
  revalidatePath('/admin/drumuri-acces/seo');
  return { ok: true };
}
