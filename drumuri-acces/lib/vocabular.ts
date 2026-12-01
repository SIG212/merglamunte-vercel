// Vocabular standard — fix, NU text liber per drum. Clasifici dificultate
// (1/2/3) + accesibil_iarna, textul vine automat și consistent, formulat
// ca RECOMANDARE (nu ca fapt), ca site-ul să nu fie tras la răspundere
// dacă cineva merge pe un drum și se blochează ("site-ul a zis că e accesibil").
import type { Dificultate, Vehicul, Rezultat } from './types';

export const DIFF_LABEL: Record<Dificultate, string> = { 1: '1/3', 2: '2/3', 3: '3/3' };

export const DIFF_CAPTION: Record<Dificultate, string> = {
  1: 'Recomandat ca accesibil cu mașină joasă, fără probleme.',
  2: 'Recomandat ca accesibil cu mașină normală, cu grijă și viteză mică. Posibil să atingă scutul pe alocuri.',
  3: 'Recomandat doar cu 4×4 sau mașină cu gardă mare la sol.',
};

export const WINTER_CAPTION: Record<'true' | 'false', string> = {
  true: 'Recomandat ca accesibil și pe timpul iernii, deși e posibil să nu fie curățat de instituții. E bine să ai lanțuri și lopată. Utilă contactarea Salvamont înainte.',
  false: 'Nu este recomandat pe timpul iernii.',
};

export function roadCaption(dificultate: Dificultate, accesibilIarna: boolean): string {
  return `${DIFF_CAPTION[dificultate]} ${WINTER_CAPTION[accesibilIarna ? 'true' : 'false']}`;
}

export interface VehicleInfo {
  label: string;
  cls: 'v-good' | 'v-caution' | 'v-4x4';
  icon: 'car' | 'car-suv';
}

export function vehicleInfo(dificultate: Dificultate): VehicleInfo {
  if (dificultate === 3) return { label: 'Recomandat 4×4', cls: 'v-4x4', icon: 'car-suv' };
  if (dificultate === 2) return { label: 'Recomandat gardă înaltă', cls: 'v-caution', icon: 'car-suv' };
  return { label: 'OK mașină normală', cls: 'v-good', icon: 'car' };
}

export const VEHICUL_LABEL: Record<Vehicul, string> = {
  normala: 'Mașină normală',
  garda: 'Mașină cu gardă înaltă',
  '4x4': '4×4',
};

export const REZULTAT_LABEL: Record<Rezultat, string> = {
  ok: 'Bun, fără probleme',
  atentie: 'OK, cu atenție',
  esuat: 'Nu am reușit să trec',
};

export function freshnessDayLabel(daysAgo: number): string {
  if (daysAgo <= 0) return 'azi';
  if (daysAgo === 1) return 'acum o zi';
  return `acum ${daysAgo} zile`;
}
