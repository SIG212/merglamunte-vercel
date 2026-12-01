import type { Metadata } from 'next';
import AvalansaApp from './AvalansaApp';

export const metadata: Metadata = {
  title: 'Autoevaluator Risc Avalanșă | MergLaMunte',
  description:
    'Evaluează riscul local de avalanșă pe baza observațiilor din teren — meteo, starea zăpezii, istoric nivologic, relief și pregătirea grupului.',
};

export default function AvalansaPage() {
  return <AvalansaApp />;
}
