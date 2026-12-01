import type { Metadata } from 'next';
import TraseeApp from './TraseeApp';

export const metadata: Metadata = {
  title: 'Generator de trasee | MergLaMunte',
  description:
    'Spui de unde pleci, câte ore vrei să mergi cu mașina și primești sugestii de trasee montane din România.',
};

export default function TraseePage() {
  return <TraseeApp />;
}
