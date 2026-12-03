import { getMasive, getDrumuri } from '@/lib/drumuri';
import Explorer from './Explorer';

// Componentă server async — cererea de date (dinamică, la request-time)
// e izolată aici, sub Suspense, conform modelului Cache Components din
// Next.js 16: shell-ul paginii rămâne static, doar acest subarbore e dinamic.
export default async function ExplorerData() {
  const [masive, drumuri] = await Promise.all([getMasive(), getDrumuri()]);
  return <Explorer masive={masive} drumuri={drumuri} />;
}
