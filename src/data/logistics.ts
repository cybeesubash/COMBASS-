export interface LogisticsCard {
  country: 'Kenya' | 'Tanzania';
  title: string;
  gateways: readonly string[];
  indiaRoutes?: readonly string[];
  circuitNote?: string;
  transfers: readonly { mode: string; detail: string }[];
  takeaway: string;
  image: string;
  alt: string;
}

export const LOGISTICS_DATA: readonly LogisticsCard[] = [
  {
    country: 'Kenya',
    title: 'Streamlined Gateway & Multi-Mode Access',
    gateways: ['Nairobi — Jomo Kenyatta International Airport (JKIA)'],
    indiaRoutes: [
      'Chennai – Mumbai – Nairobi',
      'Mumbai – Nairobi',
      'Delhi – Nairobi',
    ],
    transfers: [
      {
        mode: 'By Road',
        detail: 'Approximately 5–6 hours from Nairobi to Masai Mara, depending on route and camp.',
      },
      {
        mode: 'Domestic Safari Flight',
        detail: 'Approximately 45–60 minutes, depending on flight schedule and airstrip.',
      },
    ],
    takeaway:
      'Nairobi’s gateway combined with road and flight access makes shorter safari holidays and multi-destination Kenyan circuits practical.',
    image: '/images/pkg-safari-vehicle.webp',
    alt: 'Open-sided safari 4x4 vehicle overlooking golden Kenyan savannah plains',
  },
  {
    country: 'Tanzania',
    title: 'Northern Circuit Wilderness Access',
    gateways: [
      'Kilimanjaro International Airport',
      'Julius Nyerere International Airport',
    ],
    circuitNote:
      'Most northern-circuit safaris commonly operate from Arusha.',
    transfers: [
      {
        mode: 'By Road',
        detail: 'Access to Serengeti varies by northern-circuit route and park destination.',
      },
      {
        mode: 'Domestic Flight',
        detail: 'Regional safari flights connect Arusha and key airstrips; journey times depend on schedule and park sector.',
      },
    ],
    takeaway:
      'Ideal when planning extended wilderness exploration across the northern circuit and southern Serengeti regions.',
    image: '/images/serengeti-wilderness.webp',
    alt: 'Expansive Serengeti landscapes stretching toward far horizons',
  },
] as const;

export const LOGISTICS_DISCLAIMER =
  'Flight routing options and approximate transfer windows are indicative only and depend on airline schedules, airstrips, lodge location, and road conditions. Confirm current timings before booking.';
