import type { Metadata } from 'next';
import QueryProvider from './QueryProvider';

export const metadata: Metadata = {
  title: 'Vreme & Echipament | MergLaMunte',
  description:
    'Condiții meteo pe masive montane din România: temperatură, vânt, vizibilitate, risc avalanșă și lista de echipament recomandată.',
};

export default function MeteoLayout({ children }: LayoutProps<'/meteo'>) {
  return <QueryProvider>{children}</QueryProvider>;
}
