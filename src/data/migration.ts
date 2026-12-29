export type MigrationFocus = 'tanzania' | 'transition' | 'kenya';

export interface MigrationMonth {
  month: string;
  short: string;
  index: number;
  tanzania: string;
  kenya: string;
  focus: MigrationFocus;
  seasonLabel: string;
  description: string;
  image: string;
  alt: string;
  /** Approximate coordinate on the stylized SVG ecosystem diagram (0..1000 x 0..560) */
  mapPoint: { x: number; y: number };
}

export const MIGRATION_MONTHS: readonly MigrationMonth[] = [
  {
    month: 'January',
    short: 'Jan',
    index: 0,
    tanzania: 'Southern Serengeti',
    kenya: 'Resident wildlife',
    focus: 'tanzania',
    seasonLabel: 'Green-Season Grazing',
    description:
      'Herds gather on the nutrient-rich short-grass plains of the southern Serengeti following seasonal rains, while the Masai Mara hosts rich resident wildlife.',
    image: '/images/serengeti-calving.webp',
    alt: 'Vast wildebeest herds across green-gold southern Serengeti plains',
    mapPoint: { x: 640, y: 455 },
  },
  {
    month: 'February',
    short: 'Feb',
    index: 1,
    tanzania: 'Calving season',
    kenya: 'Resident wildlife',
    focus: 'tanzania',
    seasonLabel: 'Southern Serengeti Calving',
    description:
      'Tanzania’s standout period for the calving season across the southern Serengeti plains, drawing intense predator activity amidst open grasslands.',
    image: '/images/serengeti-calving.webp',
    alt: 'Wildebeest and zebras gathered during southern Serengeti calving season',
    mapPoint: { x: 685, y: 470 },
  },
  {
    month: 'March',
    short: 'Mar',
    index: 2,
    tanzania: 'Southern Serengeti',
    kenya: 'Resident wildlife',
    focus: 'tanzania',
    seasonLabel: 'Late Green Season',
    description:
      'Vast herds continue grazing across the southern Serengeti before shifting conditions gradually prompt movement toward central corridors.',
    image: '/images/serengeti-wilderness.webp',
    alt: 'Expansive Serengeti wilderness and granite kopjes in late afternoon sun',
    mapPoint: { x: 610, y: 430 },
  },
  {
    month: 'April',
    short: 'Apr',
    index: 3,
    tanzania: 'Central / Western Serengeti',
    kenya: 'Resident wildlife',
    focus: 'tanzania',
    seasonLabel: 'Northward Shift Begins',
    description:
      'Herds spread between the central and western Serengeti corridors, responding dynamically to regional rainfall patterns.',
    image: '/images/serengeti-wilderness.webp',
    alt: 'Serengeti plains beneath warm seasonal cloud cover',
    mapPoint: { x: 470, y: 375 },
  },
  {
    month: 'May',
    short: 'May',
    index: 4,
    tanzania: 'Western Serengeti',
    kenya: 'Resident wildlife',
    focus: 'tanzania',
    seasonLabel: 'Western Corridor Movement',
    description:
      'Columns of wildebeest and zebras trace the western Serengeti plains, moving progressively toward fresh water and greener grazing.',
    image: '/images/wildlife-wildebeest.webp',
    alt: 'Columns of wildebeest moving steadily across dusty open grasslands',
    mapPoint: { x: 350, y: 300 },
  },
  {
    month: 'June',
    short: 'Jun',
    index: 5,
    tanzania: 'Western / Central Serengeti',
    kenya: 'Migration approaching',
    focus: 'transition',
    seasonLabel: 'Transition Toward the Mara',
    description:
      'Herds gather across the western and central Serengeti while building momentum northward — the migration begins approaching Kenya’s Masai Mara.',
    image: '/images/wildlife-zebra.webp',
    alt: 'Zebras and grazers standing across sunlit dry-season plains',
    mapPoint: { x: 405, y: 235 },
  },
  {
    month: 'July',
    short: 'Jul',
    index: 6,
    tanzania: 'Northern Serengeti',
    kenya: 'Migration arriving',
    focus: 'kenya',
    seasonLabel: 'Arrival in the Masai Mara',
    description:
      'Herds move through the northern Serengeti and begin arriving in Kenya’s Masai Mara. Mara River crossing activity typically enters its seasonal window.',
    image: '/images/mara-river-crossing.webp',
    alt: 'Wildebeest herds gathering and plunging across the Mara River bank',
    mapPoint: { x: 470, y: 155 },
  },
  {
    month: 'August',
    short: 'Aug',
    index: 7,
    tanzania: 'Northern Serengeti',
    kenya: 'Peak migration period',
    focus: 'kenya',
    seasonLabel: 'Peak Masai Mara Season',
    description:
      'Peak migration period in Kenya’s Masai Mara alongside the northern Serengeti. Travellers may witness dramatic river crossings, though exact crossings cannot be guaranteed.',
    image: '/images/mara-river-crossing.webp',
    alt: 'Dramatic backlit wildebeest migration crossing churning Mara River waters',
    mapPoint: { x: 515, y: 105 },
  },
  {
    month: 'September',
    short: 'Sep',
    index: 8,
    tanzania: 'Northern Serengeti',
    kenya: 'Peak migration period',
    focus: 'kenya',
    seasonLabel: 'Peak Masai Mara Season',
    description:
      'Enormous concentrations of wildebeest, zebras, and gazelles populate the Mara–Northern Serengeti ecosystem under crisp dry-season skies.',
    image: '/images/masai-mara-plains.webp',
    alt: 'Golden grasslands and Mara River curves in Masai Mara National Reserve',
    mapPoint: { x: 575, y: 100 },
  },
  {
    month: 'October',
    short: 'Oct',
    index: 9,
    tanzania: 'Northern Serengeti',
    kenya: 'Migration continues',
    focus: 'kenya',
    seasonLabel: 'Late Peak Season',
    description:
      'Migration activity continues across the Masai Mara and northern Serengeti as grazing begins to shift ahead of returning short rains.',
    image: '/images/masai-mara-plains.webp',
    alt: 'Late dry-season golden grasses sweeping toward Mara River woodlands',
    mapPoint: { x: 635, y: 135 },
  },
  {
    month: 'November',
    short: 'Nov',
    index: 10,
    tanzania: 'Migration moves south',
    kenya: 'Herds generally depart',
    focus: 'transition',
    seasonLabel: 'Southward Return',
    description:
      'As rainfall draws herds back toward southern plains, wildebeest generally depart the Masai Mara and move southward across the Serengeti.',
    image: '/images/wildlife-wildebeest.webp',
    alt: 'Wildebeest herd moving south across open East African plains',
    mapPoint: { x: 675, y: 265 },
  },
  {
    month: 'December',
    short: 'Dec',
    index: 11,
    tanzania: 'Southern Serengeti',
    kenya: 'Resident wildlife',
    focus: 'tanzania',
    seasonLabel: 'Cycle Renews in the South',
    description:
      'Herds return to the southern Serengeti to renew the annual cycle, while Kenya’s Masai Mara continues offering rewarding resident wildlife viewing.',
    image: '/images/serengeti-wilderness.webp',
    alt: 'Wide golden Serengeti landscape stretching across distant hills',
    mapPoint: { x: 660, y: 380 },
  },
] as const;

export const MIGRATION_DISCLAIMER =
  'This is an indicative calendar, not a fixed timetable. Migration movements depend on rainfall, grazing conditions, and wildlife movements. River crossings are unpredictable in both countries and cannot be guaranteed by any responsible operator.';
