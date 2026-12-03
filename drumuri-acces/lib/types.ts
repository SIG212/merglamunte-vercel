export type Dificultate = 1 | 2 | 3;
export type Vehicul = 'normala' | 'garda' | '4x4';
export type Rezultat = 'ok' | 'atentie' | 'esuat';

export interface Masiv {
  id: number;
  slug: string;
  nume: string;
  regiune: string;
}

export interface Drum {
  id: number;
  masivId: number;
  masivSlug: string;
  slug: string;
  numeStart: string;
  numeFinal: string;
  durataText: string;
  dificultate: Dificultate;
  accesibilIarna: boolean;
  seoTitle: string | null;
  seoDescription: string | null;
}

export interface DrumCuStats extends Drum {
  likes: number;
  comentarii: number;
  poze: number;
  verif: { count: number; daysAgo: number } | null;
}

export interface Comentariu {
  id: number;
  text: string;
  createdAt: string;
}
