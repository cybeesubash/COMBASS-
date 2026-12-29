export interface SafariPackage {
  id: string;
  title: string;
  duration: string;
  nights: number;
  days: number;
  idealFor: string;
  category: 'First-Time' | 'Wildlife' | 'Grand Circuit' | 'Luxury' | 'Migration';
  priceDisplay: 'Price on Request';
  summary: string;
  highlights: readonly string[];
  image: string;
  alt: string;
  featured?: boolean;
  itineraryAnchor?: string;
}

/**
 * Reusable safari package catalog.
 * Note: Pricing, hotel names, inclusions, and exclusions are intentionally left
 * unpopulated until confirmed by Combass Holidays OPC Private Limited.
 */
export const SAFARI_PACKAGES: readonly SafariPackage[] = [
  {
    id: 'kenya-short-safari',
    title: 'Kenya Short Safari',
    duration: '4 Nights / 5 Days',
    nights: 4,
    days: 5,
    idealFor: 'First-time safari travellers',
    category: 'First-Time',
    priceDisplay: 'Price on Request',
    summary:
      'A compact Kenyan introduction crafted for travellers with limited leave who still want memorable savannah wildlife encounters.',
    highlights: [
      'Compact safari duration',
      'Designed for first-time visitors',
      'Tailored itinerary shared on enquiry',
    ],
    image: '/images/pkg-safari-vehicle.webp',
    alt: 'Open-sided khaki safari vehicle parked beneath an acacia overlooking golden plains',
  },
  {
    id: 'kenya-classic-safari',
    title: 'Kenya Classic Safari',
    duration: '5 Nights / 6 Days',
    nights: 5,
    days: 6,
    idealFor: 'Wildlife enthusiasts',
    category: 'Wildlife',
    priceDisplay: 'Price on Request',
    summary:
      'Balanced game-drive pacing focused on East Africa’s iconic predators, plains wildlife, and open photographic landscapes.',
    highlights: [
      'Extended wildlife-viewing pace',
      'Strong focus on savannah photography',
      'Custom lodge tier options on request',
    ],
    image: '/images/wildlife-lion.webp',
    alt: 'Male African lion resting in golden Masai Mara grasses',
  },
  {
    id: 'kenya-grand-safari',
    title: 'The Kenya Grand Safari',
    duration: '7 Nights / 8 Days',
    nights: 7,
    days: 8,
    idealFor: 'A broader Kenyan experience',
    category: 'Grand Circuit',
    priceDisplay: 'Price on Request',
    featured: true,
    itineraryAnchor: '#grand-itinerary',
    summary:
      'Our featured multi-destination outline combining Nairobi, Masai Mara, Lake Nakuru, and Amboseli across eight unforgettable days.',
    highlights: [
      'Nairobi • Masai Mara • Lake Nakuru • Amboseli',
      'Combines wildlife, culture & landscapes',
      'Full 8-day outline shown below',
    ],
    image: '/images/dest-amboseli.webp',
    alt: 'Elephant herd crossing Amboseli plains beneath Mount Kilimanjaro at sunrise',
  },
  {
    id: 'kenya-luxury-safari',
    title: 'Kenya Luxury Safari',
    duration: '8 Nights / 9 Days',
    nights: 8,
    days: 9,
    idealFor: 'Premium travellers',
    category: 'Luxury',
    priceDisplay: 'Price on Request',
    summary:
      'Unrushed Kenyan exploration curated for discerning travellers seeking refined pacing and elevated bespoke safari planning.',
    highlights: [
      'Unhurried 9-day itinerary frame',
      'Dedicated Kenya Safari Specialist planning',
      'Optional hot-air balloon arrangements on request',
    ],
    image: '/images/pkg-hot-air-balloon.webp',
    alt: 'Hot-air balloon drifting over misty golden Masai Mara plains at sunrise',
  },
  {
    id: 'great-migration-safari',
    title: 'Great Migration Safari',
    duration: '6 Nights / 7 Days',
    nights: 6,
    days: 7,
    idealFor: 'Migration enthusiasts',
    category: 'Migration',
    priceDisplay: 'Price on Request',
    summary:
      'Timed around the seasonal July–October Masai Mara migration window, built for travellers hoping to witness dramatic herd movements.',
    highlights: [
      'Indicative July–October focus window',
      'Mara River ecosystem orientation',
      'Note: River crossings cannot be guaranteed',
    ],
    image: '/images/mara-river-crossing.webp',
    alt: 'Wildebeest herds surging across the Mara River during Great Migration season',
  },
] as const;

export interface ItineraryDay {
  day: number;
  label: string;
  title: string;
  location: string;
  summary: string;
  image: string;
  alt: string;
}

export const KENYA_GRAND_ITINERARY: readonly ItineraryDay[] = [
  {
    day: 1,
    label: 'Day 01',
    title: 'Arrival in Nairobi',
    location: 'Nairobi Gateway',
    summary:
      'Arrive at Jomo Kenyatta International Airport, Kenya’s primary international gateway connecting India and East Africa.',
    image: '/images/dest-nairobi.webp',
    alt: 'Nairobi city skyline glimpsed beyond golden savannah grasslands of Nairobi National Park',
  },
  {
    day: 2,
    label: 'Day 02',
    title: 'Nairobi sightseeing and local experiences',
    location: 'Nairobi',
    summary:
      'Explore Nairobi’s cultural and wildlife highlights such as the Giraffe Centre, Nairobi National Park, Karen Blixen Museum, and Bomas of Kenya (subject to final confirmed plan).',
    image: '/images/wildlife-giraffe.webp',
    alt: 'Giraffe browsing acacia canopy in warm sunlit Nairobi surroundings',
  },
  {
    day: 3,
    label: 'Day 03',
    title: 'Nairobi – Masai Mara',
    location: 'Masai Mara',
    summary:
      'Transfer from Nairobi to Masai Mara by road (approx. 5–6 hours depending on route and camp) or optional domestic safari flight (approx. 45–60 minutes depending on schedule and airstrip).',
    image: '/images/masai-mara-plains.webp',
    alt: 'Golden savannah grasslands and acacia trees of Masai Mara National Reserve',
  },
  {
    day: 4,
    label: 'Day 04',
    title: 'Full-day Masai Mara safari',
    location: 'Masai Mara',
    summary:
      'Dedicated wildlife-viewing day across the reserve’s open grasslands and river systems, famed for lions, cheetahs, Big Five possibilities, and seasonal migration.',
    image: '/images/wildlife-cheetah.webp',
    alt: 'Cheetah perched alertly atop a termite mound overlooking the Masai Mara',
  },
  {
    day: 5,
    label: 'Day 05',
    title: 'Masai Mara – Lake Nakuru',
    location: 'Lake Nakuru',
    summary:
      'Journey onward to Lake Nakuru, celebrated for birdlife and flamingos, white and black rhinoceros sightings, and Rothschild’s giraffes.',
    image: '/images/dest-lake-nakuru.webp',
    alt: 'Shimmering Lake Nakuru waters bordered by acacia forest and flamingos in the distance',
  },
  {
    day: 6,
    label: 'Day 06',
    title: 'Lake Nakuru – Amboseli',
    location: 'Amboseli',
    summary:
      'Continue through Kenya’s iconic safari circuit toward Amboseli, setting the stage for wide savannah vistas framed by Mount Kilimanjaro.',
    image: '/images/dest-amboseli.webp',
    alt: 'Elephant herd crossing Amboseli savannah with Mount Kilimanjaro behind',
  },
  {
    day: 7,
    label: 'Day 07',
    title: 'Amboseli safari',
    location: 'Amboseli',
    summary:
      'Full safari exploration among Amboseli’s renowned large elephant herds, classic African savannah horizons, and Mount Kilimanjaro photography backdrops.',
    image: '/images/wildlife-elephant.webp',
    alt: 'African elephant herd striding gently in warm golden light',
  },
  {
    day: 8,
    label: 'Day 08',
    title: 'Return to Nairobi and departure',
    location: 'Nairobi Departure',
    summary:
      'Conclude your Kenyan circuit with return transfer to Nairobi for your onward international departure.',
    image: '/images/cta-sunset-safari.webp',
    alt: 'Dusk silhouette over sweeping golden African savannah horizon',
  },
] as const;

export const ITINERARY_DISCLAIMER =
  'Actual routing, driving times, accommodation, and activities depend on selected lodges, road conditions, availability, and flight schedules.';
