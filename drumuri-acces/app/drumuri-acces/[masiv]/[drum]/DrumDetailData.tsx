import { notFound } from 'next/navigation';
import { getMasivBySlug, getDrumBySlug, getComentariiAprobate } from '@/lib/drumuri';
import DrumDetail from './DrumDetail';

export default async function DrumDetailData({
  params,
}: {
  params: Promise<{ masiv: string; drum: string }>;
}) {
  const { masiv: masivSlug, drum: drumSlug } = await params;
  const [masiv, drum] = await Promise.all([
    getMasivBySlug(masivSlug),
    getDrumBySlug(masivSlug, drumSlug),
  ]);
  if (!masiv || !drum) notFound();

  const comentarii = await getComentariiAprobate(drum.id);
  return <DrumDetail masiv={masiv} drum={drum} comentarii={comentarii} />;
}
