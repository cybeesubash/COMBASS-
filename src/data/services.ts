export interface ServicePillar {
  id: 'curated' | 'ground' | 'international' | 'support';
  number: string;
  buttonLabel: string;
  title: string;
  subtitle?: string;
  description: string;
  items: readonly string[];
  posterImage: string;
  posterAlt: string;
  ctaLabel: string;
}

export const SERVICES_INTRO = {
  heading: 'Our Services',
  heroPitch:
    'From dream destinations to doorstep documentation — we handle your hotels, transfers, tickets, and travel formalities, so all you do is pack your bags.',
  body: 'Combass Holidays OPC Private Limited is a full-service tour operator specializing in curated domestic and international holiday packages. We design and deliver end-to-end travel experiences across three signature destinations — the Andaman Islands, Kashmir, and Kenya.',
} as const;

export const SERVICE_PILLARS: readonly ServicePillar[] = [
  {
    id: 'curated',
    number: '01',
    buttonLabel: 'Holiday Packages',
    title: 'Curated Holiday Packages',
    subtitle: '3 to 7 Nights · Budget, Premium & Luxury',
    description:
      'Fixed-itinerary tour packages ranging from 3 nights to 7 nights, available across Budget, Premium, and Luxury accommodation tiers — tailored for couples, honeymooners, families, and wildlife enthusiasts.',
    items: [
      'Andaman Islands: Coastal, Candlelight, Scuba, Three Island & Blue Escape',
      'Kashmir Valley: Couple, Signature & Seasonal Winter Snow Editions',
      'Kenya Safaris: Short, Classic, Grand, Migration & Luxury outlines',
      'Accommodation tiers spanning Budget, Comfort 3★, Premium & Luxury',
    ],
    posterImage: '/images/svc-kenya-safari.webp',
    posterAlt: 'Combass Holidays official Kenya Safari poster with specialist number 7845 36 7845',
    ctaLabel: 'Explore Packages',
  },
  {
    id: 'ground',
    number: '02',
    buttonLabel: 'Ground Handling',
    title: 'Complete Ground Handling',
    subtitle: 'End-to-End Local Operations',
    description:
      'Every stay, airport transfer, ferry ticket, and sightseeing entry arranged seamlessly so you travel smoothly from arrival to departure.',
    items: [
      'Hotel & resort bookings across all categories',
      'Airport pickup and drop-off',
      'Private vehicle transfers and guided sightseeing',
      'Inter-island cruise/ferry ticket bookings (Andaman)',
      'Entry tickets to monuments, shows, and attractions',
    ],
    posterImage: '/images/svc-transfers.webp',
    posterAlt: 'Combass Holidays official All Transfers and Sightseeing private vehicle poster',
    ctaLabel: 'Enquire Ground Handling',
  },
  {
    id: 'international',
    number: '03',
    buttonLabel: 'Visa & International',
    title: 'International Travel Facilitation',
    subtitle: 'Kenya & overseas packages',
    description:
      'Structured pre-departure coordination for international journeys — covering entry authorization, insurance, health guidelines, and flights.',
    items: [
      'Visa and e-Travel Authorization (eTA) assistance',
      'Mandatory travel health insurance arrangement',
      'Vaccination appointment coordination (e.g., Yellow Fever)',
      'International flight booking assistance',
    ],
    posterImage: '/images/svc-visa-passport.webp',
    posterAlt: 'Passport, boarding pass, camera, and departures gate overlooking international landmarks',
    ctaLabel: 'Get Documentation Help',
  },
  {
    id: 'support',
    number: '04',
    buttonLabel: '24/7 Trip Support',
    title: 'Dedicated Trip Support',
    subtitle: 'Before Departure & Throughout Your Tour',
    description:
      'Continuous on-tour coordination from our travel desk, local representatives, and driver-guides so help is always a phone call away.',
    items: [
      '24/7 on-tour phone assistance',
      'Local representative and driver-guide support throughout the journey',
      'Itinerary amendment assistance, subject to availability',
    ],
    posterImage: '/images/svc-hotel-app.webp',
    posterAlt: 'Combass Holidays official custom hotel booking app service poster',
    ctaLabel: 'Contact Support Desk',
  },
] as const;

export interface OfficialPoster {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export const OFFICIAL_POSTERS: readonly OfficialPoster[] = [
  {
    id: 'poster-transfers',
    title: 'All Transfers + Sightseeing (Private Vehicle)',
    caption: 'Private transfers, guided sightseeing & flexible itinerary coordination.',
    image: '/images/svc-transfers.webp',
    alt: 'Combass Holidays poster — All Transfers and Sightseeing by private vehicle',
  },
  {
    id: 'poster-kenya',
    title: 'Plan Your Kenya Safari',
    caption: 'Speak directly with our Kenya Specialist on 7845 36 7845.',
    image: '/images/svc-kenya-safari.webp',
    alt: 'Combass Holidays poster — Plan Your Kenya Safari with 7845 36 7845',
  },
  {
    id: 'poster-hotel-app',
    title: 'Custom Hotel Booking App',
    caption: 'Your Hotel, Your App — We Make It. Built for partner hotels & resorts.',
    image: '/images/svc-hotel-app.webp',
    alt: 'Combass Holidays poster — Your Hotel Deserves Its Own Booking App',
  },
  {
    id: 'poster-visa',
    title: 'Passport, Visa & Flight Assistance',
    caption: 'Documentation support, eTA guidance & international flight coordination.',
    image: '/images/svc-visa-passport.webp',
    alt: 'Passport, boarding passes, and departures terminal for global travel',
  },
] as const;
