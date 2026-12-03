import { redirect } from 'next/navigation';
import { getDrumuriSeo } from '@/lib/admin-actions';
import SeoEditor from './SeoEditor';

// Componentă server async izolată sub Suspense (vezi app/drumuri/ExplorerData.tsx
// pentru același model): cookies()/getDrumuriSeo() sunt date dinamice, la
// request-time, deci shell-ul paginii (page.tsx) rămâne static/prerenderabil.
export default async function SeoData() {
  let rows: Awaited<ReturnType<typeof getDrumuriSeo>>;
  try {
    rows = await getDrumuriSeo();
  } catch {
    redirect('/admin/drumuri-acces/login');
  }
  return <SeoEditor drumuri={rows} />;
}
