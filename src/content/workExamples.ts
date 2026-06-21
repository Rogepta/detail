export interface WorkExample {
  id: string;
  image?: string;
  category: string;
  title: string;
  isBeforeAfter?: boolean;
  beforeImage?: string;
  afterImage?: string;
}

export const workExamples: WorkExample[] = [
  { id: '1',  image: 'shumka.webp',        category: 'SND',  title: 'Шумоизоляция кузова' },
  { id: '2',  image: 'beetle.webp',        category: 'POL',  title: 'VW Beetle — защитное покрытие' },
  { id: '3',  image: 'chaser.webp',        category: 'POL',  title: 'Toyota Chaser — керамика' },
  {
    id: '4',
    isBeforeAfter: true,
    beforeImage: 'fender-before.webp',
    afterImage:  'fender-after.webp',
    category: 'POL',
    title: 'Коррекция ЛКП — до/после',
  },
  { id: '5',  image: 'honda-cbr.webp',     category: 'MOTO', title: 'Honda CBR600RR' },
  { id: '6',  image: 'multivan-wrap.webp', category: 'WRAP', title: 'VW Multivan — оклейка плёнкой' },
  { id: '7',  image: 'bmw-2gc.webp',       category: 'COAT', title: 'BMW 2 Gran Coupe — керамика' },
  { id: '8',  image: 'bmw-m4-ppf.webp',    category: 'PPF',  title: 'BMW M4 — защита фар плёнкой' },
  { id: '9',  image: 'range-rover.webp',   category: 'COAT', title: 'Range Rover Sport — керамика' },
  { id: '10', image: 'bmw-m4-red.webp',    category: 'COAT', title: 'BMW M4 — полировка и керамика' },
  { id: '11', image: 'lexus-wash.webp',    category: 'CHEM', title: 'Lexus RX — детейлинг мойка' },
  { id: '12', image: 'arteon.webp',        category: 'COAT', title: 'VW Arteon — керамика' },
];
