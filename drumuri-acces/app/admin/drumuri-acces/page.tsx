import { Suspense } from 'react';
import AdminData from './AdminData';

function AdminFallback() {
  return <div style={{ padding: 32, textAlign: 'center', color: 'var(--text-3)' }}>Se încarcă…</div>;
}

export default function AdminDrumuriAccesPage() {
  return (
    <Suspense fallback={<AdminFallback />}>
      <AdminData />
    </Suspense>
  );
}
