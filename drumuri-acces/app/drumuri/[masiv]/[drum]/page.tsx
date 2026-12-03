import { Suspense } from 'react';
import type { Metadata } from 'next';
import { getMasivBySlug, getDrumBySlug } from '@/lib/drumuri';
import { roadCaption } from '@/lib/vocabular';
import DrumDetailData from './DrumDetailData';

type Params = Promise<{ masiv: string; drum: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { masiv: masivSlug, drum: drumSlug } = await params;
  const [masiv, drum] = await Promise.all([
    getMasivBySlug(masivSlug),
    getDrumBySlug(masivSlug, drumSlug),
  ]);
  if (!masiv || !drum) return { title: 'Drum de acces | MergLaMunte' };

  // seo_title / seo_description sunt setate manual din admin
  // (/admin/drumuri-acces/seo) și au prioritate față de titlul/descrierea
  // generate automat — util pentru a viza termeni de căutare specifici
  // (ex. "stare drum stâna lui burnei; drum burnei; drum nucșoara-burnei").
  const title = drum.seoTitle?.trim() || `${drum.numeStart} → ${drum.numeFinal} | ${masiv.nume} | MergLaMunte`;
  const description =
    drum.seoDescription?.trim() || roadCaption(drum.dificultate, drum.accesibilIarna);
  const keywords = drum.seoTitle
    ? drum.seoTitle.split(';').map((k) => k.trim()).filter(Boolean)
    : undefined;

  return { title, description, keywords };
}

export default function DrumDetailPage({ params }: { params: Params }) {
  return (
    <>
      <Suspense fallback={<DetailFallback />}>
        <DrumDetailData params={params} />
      </Suspense>
    </>
  );
}

function DetailFallback() {
  return <div className="detail-wrap">Se încarcă…</div>;
}
