import { Suspense } from 'react';
import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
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
  const title = `${drum.numeStart} → ${drum.numeFinal} | ${masiv.nume} | MergLaMunte`;
  return {
    title,
    description: roadCaption(drum.dificultate, drum.accesibilIarna),
  };
}

export default function DrumDetailPage({ params }: { params: Params }) {
  return (
    <>
      <SiteHeader />
      <Suspense fallback={<DetailFallback />}>
        <DrumDetailData params={params} />
      </Suspense>
    </>
  );
}

function DetailFallback() {
  return <div className="detail-wrap">Se încarcă…</div>;
}
