import { Suspense } from 'react';
import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import ExplorerData from './ExplorerData';

export const metadata: Metadata = {
  title: 'Drumuri de acces cu mașina | MergLaMunte',
  description:
    'Accesibilitate auto pe drumuri forestiere și montane din România. Caută după nume, filtrează după masiv, dificultate sau accesibilitate iarna.',
};

export default function DrumuriAccesPage() {
  return (
    <>
      <SiteHeader />
      <div className="page-header">
        <div className="page-header-inner">
          <div className="page-label">MergLaMunte</div>
          <h1 className="page-title">Drumuri de acces cu mașina</h1>
          <p className="page-desc">
            Accesibilitate auto pe drumuri forestiere și montane din România. Caută după nume,
            filtrează după masiv, dificultate sau accesibilitate iarna.
          </p>
        </div>
      </div>
      <Suspense fallback={<ExplorerFallback />}>
        <ExplorerData />
      </Suspense>
    </>
  );
}

function ExplorerFallback() {
  return (
    <div className="results-main">
      <div className="results-count">Se încarcă drumurile…</div>
    </div>
  );
}
