export type AdvantageKey = 'kenya' | 'tanzania' | 'both' | 'depends';

export interface ComparisonRow {
  category: string;
  kenya: string;
  tanzania: string;
  standout: AdvantageKey;
  note?: string;
}

export const AREA_METRICS = {
  kenya: {
    name: 'Masai Mara',
    country: 'Kenya',
    designation: 'National Reserve',
    areaSqKm: 1510,
    relativeLabel: '1x',
    image: '/images/masai-mara-plains.webp',
    alt: 'Golden grasslands and winding Mara River flanked by flat-top acacia trees in Kenya Masai Mara at sunrise',
    summary:
      'Open grasslands and river systems structured for practical, manageable game drives across a compact reserve.',
  },
  tanzania: {
    name: 'Serengeti',
    country: 'Tanzania',
    designation: 'National Park',
    areaSqKm: 14763,
    relativeLabel: 'Approx. 9.8x larger',
    image: '/images/serengeti-wilderness.webp',
    alt: 'Vast endless plains with ancient granite kopjes and acacia woodlands in Tanzania Serengeti National Park',
    summary:
      'Vast grasslands, woodlands, and rocky outcrops spanning an enormous wilderness suited to extended exploration.',
  },
} as const;

export const COMPARISON_ROWS: readonly ComparisonRow[] = [
  {
    category: 'Protected area',
    kenya: 'National Reserve',
    tanzania: 'National Park',
    standout: 'depends',
  },
  {
    category: 'Approximate area',
    kenya: '1,510 sq. km',
    tanzania: '14,763 sq. km',
    standout: 'tanzania',
    note: 'A larger park does not automatically provide a better wildlife-viewing experience.',
  },
  {
    category: 'Relative size',
    kenya: '1x baseline',
    tanzania: 'Approximately 9.8x larger',
    standout: 'depends',
  },
  {
    category: 'Landscape',
    kenya: 'Open grasslands and river systems',
    tanzania: 'Vast grasslands, woodlands and rocky outcrops',
    standout: 'both',
  },
  {
    category: 'Wildlife viewing',
    kenya: 'High visibility in open terrain; famous for lions and cheetahs',
    tanzania: 'Equally remarkable wildlife spread across a far larger wilderness',
    standout: 'both',
  },
  {
    category: 'Migration experience',
    kenya: 'Iconic Mara River crossings (typically July–October)',
    tanzania: 'Full-circuit migration including February southern calving season',
    standout: 'depends',
  },
  {
    category: 'Safari duration',
    kenya: 'Well suited to shorter 4–8 night itineraries',
    tanzania: 'Suited to longer expeditions exploring vast regions',
    standout: 'kenya',
  },
  {
    category: 'Accessibility',
    kenya: 'Nairobi JKIA gateway; ~5–6 hrs road or ~45–60 min flight',
    tanzania: 'Kilimanjaro / Dar es Salaam gateways; northern circuit via Arusha',
    standout: 'kenya',
  },
  {
    category: 'Park fees',
    kenya: 'USD 100 (Jan–Jun) / USD 200 (Jul–Dec) per adult/day',
    tanzania: 'TZS 178,850 + 18% VAT (~TZS 211,043) 2026–27 high season',
    standout: 'depends',
    note: 'Compare complete itineraries rather than entry tickets alone; concession charges and travel components vary.',
  },
  {
    category: 'Accommodation',
    kenya: 'Range of safari camps and lodges serving short and luxury stays',
    tanzania: 'Range of safari camps and lodges; concession fees may apply',
    standout: 'both',
  },
  {
    category: 'Multi-destination itineraries',
    kenya: 'Nairobi, Masai Mara, Lake Nakuru & Amboseli in one holiday',
    tanzania: 'Extensive northern-circuit wilderness exploration',
    standout: 'kenya',
  },
] as const;

export interface FinalComparisonRow {
  category: string;
  outcome: string;
  key: AdvantageKey;
}

export const FINAL_COMPARISON_MATRIX: readonly FinalComparisonRow[] = [
  { category: 'Compact safari destination', outcome: 'Kenya', key: 'kenya' },
  { category: 'Shorter safari itineraries', outcome: 'Kenya', key: 'kenya' },
  { category: 'Iconic Mara River crossings', outcome: 'Kenya', key: 'kenya' },
  { category: 'Calving season', outcome: 'Tanzania', key: 'tanzania' },
  { category: 'Vast wilderness', outcome: 'Tanzania', key: 'tanzania' },
  { category: 'Multi-destination Kenyan circuit', outcome: 'Kenya', key: 'kenya' },
  { category: 'First African safari', outcome: 'Kenya is a compelling choice', key: 'kenya' },
  { category: 'Predator-viewing opportunities', outcome: 'Both', key: 'both' },
  { category: 'Big Five experience', outcome: 'Both', key: 'both' },
  { category: 'Budget flexibility', outcome: 'Depends on itinerary and season', key: 'depends' },
  { category: 'Luxury safari', outcome: 'Both', key: 'both' },
] as const;

export const PARK_FEES = {
  kenya: [
    {
      season: 'January – June',
      amount: 100,
      currency: 'USD',
      display: 'USD 100',
      unit: 'per non-resident adult / day',
      note: 'Lower-season published 2026 reference entry tariff.',
    },
    {
      season: 'July – December',
      amount: 200,
      currency: 'USD',
      display: 'USD 200',
      unit: 'per non-resident adult / day',
      note: 'Peak migration and second-half published 2026 reference tariff.',
    },
  ],
  tanzania: {
    tariffPeriod: '2026–27 High-Season Non-Resident Adult Tariff',
    beforeVat: 178850,
    beforeVatDisplay: 'TZS 178,850',
    vatRate: '18% VAT',
    includingVat: 211043,
    includingVatDisplay: 'Approx. TZS 211,043',
    note: 'Additional concession charges may apply depending on accommodation location.',
  },
  disclaimer:
    'Rates are reference information from the supplied report (published 2026 / 2026–27 tariffs). Confirm actual fees, taxes, concession charges, and applicable regulations for your travel dates before booking. Park entry fees are only one component of total safari cost — accommodation, transport, vehicle sharing, guide charges, and international flights also determine final package pricing.',
} as const;
