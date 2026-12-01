import { notFound } from 'next/navigation';
import { getMasivBySlug, getDrumuri } from '@/lib/drumuri';
import MasivDrumuriList from './MasivDrumuriList';

export default async function MasivDrumuriData({
  params,
}: {
  params: Promise<{ masiv: string }>;
}) {
  const { masiv: masivSlug } = await params;
  const masiv = await getMasivBySlug(masivSlug);
  if (!masiv) notFound();
  const drumuri = await getDrumuri(masivSlug);
  return <MasivDrumuriList masiv={masiv} drumuri={drumuri} />;
}
