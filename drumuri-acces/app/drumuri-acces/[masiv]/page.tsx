import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import { getMasivBySlug } from '@/lib/drumuri';
import MasivDrumuriData from './MasivDrumuriData';

type Params = Promise<{ masiv: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { masiv: masivSlug } = await params;
  const masiv = await getMasivBySlug(masivSlug);
  if (!masiv) return { title: 'Drumuri de acces | MergLaMunte' };
  return {
    title: `Drumuri de acces — ${masiv.nume} | MergLaMunte`,
    description: `Accesibilitate auto pe drumurile de acces din ${masiv.nume} (${masiv.regiune}): dificultate, vehicul recomandat, confirmări recente de la comunitate.`,
  };
}

export default function MasivPage({ params }: { params: Params }) {
  return (
    <>
      <SiteHeader />
      <Suspense fallback={<MasivFallback />}>
        <MasivDrumuriData params={params} />
      </Suspense>
    </>
  );
}

function MasivFallback() {
  return (
    <>
      <div className="page-header">
        <div className="page-header-inner">
          <div className="page-label">
            <Link href="/drumuri-acces">MergLaMunte</Link>
          </div>
          <h1 className="page-title">Se încarcă…</h1>
        </div>
      </div>
    </>
  );
}
