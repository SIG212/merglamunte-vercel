import { redirect } from 'next/navigation';
import { getPendingItems } from '@/lib/admin-actions';
import AdminDashboard from './AdminDashboard';

// Componentă server async izolată sub Suspense (vezi app/drumuri-acces/ExplorerData.tsx
// pentru același model): cookies()/getPendingItems() sunt date dinamice, la
// request-time, deci shell-ul paginii (page.tsx) rămâne static/prerenderabil.
export default async function AdminData() {
  let data: Awaited<ReturnType<typeof getPendingItems>>;
  try {
    data = await getPendingItems();
  } catch {
    redirect('/admin/drumuri-acces/login');
  }
  return <AdminDashboard {...data} />;
}
