export interface Question {
  id: string;
  text: string;
  pts: number;
}

export interface QuestionSection {
  icon: string;
  title: string;
  full?: boolean;
  questions: Question[];
}

export const SECTIONS: QuestionSection[] = [
  {
    icon: '🌨️',
    title: 'Starea meteo,\nanterioară și prezentă',
    questions: [
      { id: 'meteo-ploaie', text: 'A plouat în ultimele trei zile?', pts: 3 },
      { id: 'meteo-ninsoare', text: 'A nins mai mult de 3 cm în ultimele 3 zile?', pts: 3 },
      { id: 'meteo-vant', text: 'A bătut vântul peste zăpadă în ultimele 5 zile?', pts: 3 },
      { id: 'meteo-temp', text: 'Temperatura aerului este peste 0 grade Celsius?', pts: 1 },
      { id: 'meteo-vizibilitate', text: 'Vizibilitate redusă (noapte, ceață)?', pts: 3 },
    ],
  },
  {
    icon: '❄️',
    title: 'Starea zăpezii',
    questions: [
      { id: 'zapada-adanca', text: 'Zăpadă adâncă (înfunzi piciorul 20–40 cm)?', pts: 3 },
      { id: 'zapada-f-adanca', text: 'Zăpadă foarte adâncă (înfunzi piciorul peste 40 cm)?', pts: 5 },
      { id: 'zapada-umeda', text: 'Zăpadă umedă?', pts: 2 },
      { id: 'zapada-neregulat', text: 'Strat de zăpadă neregulat (grosime, structură)?', pts: 1 },
      { id: 'cornise', text: 'Cornișe?', pts: 5 },
      { id: 'strat-fragil', text: 'Strat intern fragil? Posibil după chiciură sau pe versant fără soare după frig?', pts: 3 },
    ],
  },
  {
    icon: '🌡️',
    title: 'Istoric nivologic zonal',
    questions: [
      { id: 'avalansa-ziua', text: 'Avalanșă produsă în timpul zilei?', pts: 4 },
      { id: 'avalansa-recent', text: 'Avalanșă produsă ieri sau alaltăieri?', pts: 2 },
      { id: 'fisuri', text: 'Fisuri în stratul de zăpadă?', pts: 1 },
    ],
  },
  {
    icon: '⛰️',
    title: 'Relieful traseului',
    questions: [
      { id: 'fara-adapost', text: 'Traseu fără adăpost?', pts: 4 },
      { id: 'expus', text: 'Traseu expus (avalanșe, crevase)?', pts: 1 },
      { id: 'rar-folosit', text: 'Traseu rar folosit?', pts: 1 },
      { id: 'panta-30', text: 'Traseu cu pante înclinate 30 grade și peste?', pts: 4 },
      { id: 'panta-30-dominant', text: 'Traseu dominat de pante înclinate 30 grade și peste?', pts: 2 },
      { id: 'panta-convexa', text: 'Traseu cu pante înclinate convexe?', pts: 1 },
    ],
  },
  {
    icon: '🎒',
    title: 'Nivelul de pregătire și dotare al grupului',
    full: true,
    questions: [
      { id: 'nivel-tehnic', text: 'Excursioniști cu nivel tehnic redus?', pts: 1 },
      { id: 'conditie-fizica', text: 'Excursioniști cu condiție fizică slabă?', pts: 1 },
      { id: 'fara-echipament', text: 'Excursionist fără echipament (lopată, PIEPS, sondă)?', pts: 1 },
      { id: 'grup-mare', text: 'Grup de peste 5 persoane?', pts: 1 },
      { id: 'grup-neantrenat', text: 'Grup neantrenat pentru acordarea de ajutor?', pts: 1 },
    ],
  },
];

export const MAX_SCORE = 55;

export interface ResultTier {
  min: number;
  max: number;
  cls: 'result-safe' | 'result-suspect' | 'result-danger';
  emoji: string;
  badge: string;
  name: string;
  desc: string;
  advice: string;
}

export const RESULTS: ResultTier[] = [
  {
    min: 0,
    max: 7,
    cls: 'result-safe',
    emoji: '☕',
    badge: '0–7 puncte',
    name: 'Situația pare sigură',
    desc: 'Condițiile generale nu indică un risc major de avalanșă. Rămâi vigilent — condițiile montane se pot schimba rapid și imprevizibil.',
    advice: 'Mergeți pe traseu cu precauțiile standard. Supravegheați schimbarea condițiilor. Fiți vigilenți!',
  },
  {
    min: 8,
    max: 22,
    cls: 'result-suspect',
    emoji: '⚠️',
    badge: '8–22 puncte',
    name: 'Situație suspectă',
    desc: 'Există factori de risc semnificativi prezenți. Avalanșele sunt posibile pe pante abrupte și în culoarele expuse.',
    advice: 'Mergeți foarte prudent pe acest drum. Evitați trecerile expuse și mergeți de la un adăpost la altul.',
  },
  {
    min: 23,
    max: 999,
    cls: 'result-danger',
    emoji: '🚨',
    badge: '23–55 puncte',
    name: 'Situație delicată',
    desc: 'Condițiile sunt periculoase. Riscul de avalanșă este ridicat și poate afecta inclusiv terenul mai puțin expus.',
    advice: 'Este mai bine să se renunțe deocamdată la traseul programat. Abordați-l numai dacă sunteți foarte experimentat.',
  },
];
