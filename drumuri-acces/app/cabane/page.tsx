import type { Metadata } from 'next';
import CabaneApp from './CabaneApp';

export const metadata: Metadata = {
  title: 'Topul Cabanelor din Carpați — Ghidul Definitiv | MergLaMunte',
  description:
    '30 de cabane din Carpați evaluate metodic după priveliște, mâncare, camere, curățenie, toalete și nota Google.',
};

export default function CabanePage() {
  return <CabaneApp />;
}
