import { Suspense } from 'react';
import SeoData from './SeoData';

function SeoFallback() {
  return <div style={{ padding: 32, textAlign: 'center', color: 'var(--text-3)' }}>Se încarcă…</div>;
}

export default function AdminSeoPage() {
  return (
    <Suspense fallback={<SeoFallback />}>
      <SeoData />
    </Suspense>
  );
}
