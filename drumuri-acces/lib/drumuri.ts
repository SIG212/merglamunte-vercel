import { sql } from './db';
import type { Masiv, DrumCuStats, Comentariu } from './types';

export async function getMasive(): Promise<Masiv[]> {
  const rows = await sql`
    select id, slug, nume, regiune from masive order by nume
  `;
  return rows as Masiv[];
}

export async function getMasivBySlug(slug: string): Promise<Masiv | null> {
  const rows = await sql`
    select id, slug, nume, regiune from masive where slug = ${slug}
  `;
  return (rows[0] as Masiv) ?? null;
}

// Listă flat cu toate statisticile agregate — folosită de pagina
// /drumuri (explorer filtrabil) și de /drumuri/[masiv].
export async function getDrumuri(filtruMasivSlug?: string): Promise<DrumCuStats[]> {
  const rows = await sql`
    select
      d.id, d.masiv_id as "masivId", m.slug as "masivSlug", d.slug,
      d.nume_start as "numeStart", d.nume_final as "numeFinal",
      d.durata_text as "durataText", d.dificultate, d.accesibil_iarna as "accesibilIarna",
      d.seo_title as "seoTitle", d.seo_description as "seoDescription",
      coalesce(l.cnt, 0)::int as likes,
      coalesce(c.cnt, 0)::int as comentarii,
      coalesce(p.cnt, 0)::int as poze,
      v.ultima_data, v.cnt_luna
    from drumuri d
    join masive m on m.id = d.masiv_id
    left join (select drum_id, count(*) cnt from likes group by drum_id) l on l.drum_id = d.id
    left join (select drum_id, count(*) cnt from comentarii where approved group by drum_id) c on c.drum_id = d.id
    left join (select drum_id, count(*) cnt from poze where approved group by drum_id) p on p.drum_id = d.id
    left join (
      select drum_id,
        max(data_parcurgere) as ultima_data,
        count(*) filter (where data_parcurgere >= current_date - interval '30 days') as cnt_luna
      from verificari_drum where approved group by drum_id
    ) v on v.drum_id = d.id
    where d.activ and (${filtruMasivSlug ?? null}::text is null or m.slug = ${filtruMasivSlug ?? null})
    order by m.nume, d.nume_start
  `;

  return rows.map((r) => {
    const row = r as typeof r & { ultima_data: string | null; cnt_luna: number | null };
    let verif: DrumCuStats['verif'] = null;
    if (row.ultima_data) {
      const daysAgo = Math.floor(
        (Date.now() - new Date(row.ultima_data).getTime()) / (1000 * 60 * 60 * 24)
      );
      verif = { count: Number(row.cnt_luna ?? 0), daysAgo };
    }
    return {
      id: row.id,
      masivId: row.masivId,
      masivSlug: row.masivSlug,
      slug: row.slug,
      numeStart: row.numeStart,
      numeFinal: row.numeFinal,
      durataText: row.durataText,
      dificultate: row.dificultate,
      accesibilIarna: row.accesibilIarna,
      seoTitle: row.seoTitle,
      seoDescription: row.seoDescription,
      likes: row.likes,
      comentarii: row.comentarii,
      poze: row.poze,
      verif,
    };
  });
}

export async function getDrumBySlug(
  masivSlug: string,
  drumSlug: string
): Promise<DrumCuStats | null> {
  const all = await getDrumuri(masivSlug);
  return all.find((d) => d.slug === drumSlug) ?? null;
}

export async function getComentariiAprobate(drumId: number): Promise<Comentariu[]> {
  const rows = await sql`
    select id, text, created_at as "createdAt"
    from comentarii
    where drum_id = ${drumId} and approved
    order by created_at desc
    limit 20
  `;
  return rows as Comentariu[];
}
