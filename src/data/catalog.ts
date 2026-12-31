export interface PackagePriceTier {
  label: string;
  price: string;
  hotels: string;
}

export interface CatalogPackage {
  id: string;
  destination: 'Andaman' | 'Kashmir' | 'Kenya';
  title: string;
  route: string;
  duration: string;
  mealPlan?: string;
  category: string;
  priceLabel: string;
  priceNote?: string;
  tiers?: readonly PackagePriceTier[];
  summary: string;
  highlights: readonly string[];
  inclusions?: readonly string[];
  exclusions?: readonly string[];
  validity?: string;
  image: string;
  alt: string;
  featured?: boolean;
  itineraryAnchor?: string;
}

/**
 * Unified verified package catalog.
 * Order: Featured spotlight trio first, then Andaman → Kashmir → Kenya.
 */
export const CATALOG_PACKAGES: readonly CatalogPackage[] = [

  // ═══════════════════════════════════════════════════════════
  //  FEATURED SPOTLIGHT — shown first on page load (All tab)
  // ═══════════════════════════════════════════════════════════

  {
    id: 'kenya-short-safari',
    destination: 'Kenya',
    title: 'Kenya Short Safari',
    route: 'Nairobi · Masai Mara',
    duration: '4 Nights / 5 Days',
    category: 'First-Time Safari',
    priceLabel: 'Price on Request',
    featured: true,
    summary:
      'A compact Kenyan introduction crafted for first-time safari travellers — golden savannah game drives, iconic wildlife encounters, and unforgettable Masai Mara horizons on a shorter holiday window.',
    highlights: [
      'Masai Mara open-plains game-drive focus',
      'Big Five & predator sightings',
      'Exact lodge list & pricing on enquiry',
    ],
    image: '/images/masai-mara-plains.webp',
    alt: 'Golden Masai Mara savannah at sunrise with acacia trees and open plains',
  },

  {
    id: 'kashmir-winter-tale',
    destination: 'Kashmir',
    title: 'The Winter Tale',
    route: 'Kashmir Valley',
    duration: 'Seasonal Winter Brochure',
    category: 'Winter Escape',
    priceLabel: 'Price on Request',
    featured: true,
    summary:
      'An atmospheric seasonal Kashmir itinerary crafted for crisp winter vistas, snowfall walks, and memorable mountain hospitality. Kashmir at its most magical.',
    highlights: [
      'Snow-dusted valley & Dal Lake in winter',
      'Tailored for couples, families & small groups',
      'Confirmed pricing & hotel details on enquiry',
    ],
    image: '/images/dest-gulmarg.webp',
    alt: 'Snow-covered Gulmarg slopes and alpine winter landscape in Kashmir',
  },

  // ═══════════════════════════════════════════════════════════
  //  ANDAMAN ISLANDS (5 packages)
  // ═══════════════════════════════════════════════════════════

  {
    id: 'andaman-coastal-escape',
    destination: 'Andaman',
    title: 'Andaman Coastal Escape',
    route: 'Port Blair · Havelock Island',
    duration: '3 Nights / 4 Days',
    mealPlan: 'CPAI (Room + Breakfast)',
    category: 'Value Island Break',
    priceLabel: '₹14,999 / person',
    priceNote: 'Twin sharing · excluding GST',
    tiers: [
      {
        label: 'Value Stay',
        price: '₹14,999 / person (excl. GST)',
        hotels: 'MK Residency, Port Blair (2N) · Orchid Villa or similar, Havelock (1N)',
      },
    ],
    summary:
      'A compact Port Blair and Havelock island getaway pairing historic Cellular Jail sightseeing with turquoise beaches and scheduled cruise transfers.',
    highlights: [
      'Cellular Jail & Light & Sound Show',
      "Corbyn\u2019s Cove, Radhanagar & Kalapathar Beaches",
      'Scheduled inter-island ferry & airport transfers',
    ],
    inclusions: [
      '3 nights accommodation with daily breakfast (CPAI)',
      'Port Blair – Havelock – Port Blair cruise transfers',
      'Airport pickup/drop & mentioned sightseeing',
    ],
    exclusions: [
      'Airfare to/from Port Blair',
      'Lunch, dinner & optional water sports',
      'Personal expenses & weather-related extras',
    ],
    validity: 'Price valid for 7 days from date of sharing itinerary.',
    image: '/images/dest-havelock.webp',
    alt: 'White sand shoreline and turquoise water at Havelock Island, Andaman',
  },
  {
    id: 'andaman-candlelight-dinner',
    destination: 'Andaman',
    title: 'Romantic Candlelight Dinner Escape',
    route: 'Port Blair · Havelock Island',
    duration: '3 Nights / 4 Days',
    mealPlan: 'CP Plan (Bed & Breakfast)',
    category: 'Honeymoon / Couple',
    priceLabel: 'From ₹36,999 / couple',
    priceNote: 'Budget, Premium & Luxury tiers · excl. GST',
    featured: true,
    tiers: [
      {
        label: 'Budget',
        price: '₹36,999 / couple (excl. GST)',
        hotels: 'MK Residency or similar (2N) · Wonderland Beach Resort or similar (1N)',
      },
      {
        label: 'Premium',
        price: '₹49,999 / couple (excl. GST)',
        hotels: 'TSG Emerald View or similar (2N) · TSG Blue Resort or similar (1N)',
      },
      {
        label: 'Luxury',
        price: '₹79,999 / couple (excl. GST)',
        hotels: 'Welcome Hotel by ITC or similar (2N) · Sea Shell / Silver Sand Resort or similar (1N)',
      },
    ],
    summary:
      'Designed exclusively for couples with three curated accommodation tiers and a romantic beachside candlelight dinner at Havelock Island.',
    highlights: [
      'Romantic beachside candlelight dinner at Havelock',
      "Cellular Jail, Corbyn\u2019s Cove & Radhanagar Beach",
      'Choice of Budget, Premium, or ITC Luxury tier',
    ],
    inclusions: [
      '3 nights accommodation with daily breakfast',
      'Private/scheduled ferry tickets & airport transfers',
      'Beachside candlelight dinner experience',
    ],
    exclusions: [
      'Airfare & optional water activities',
      'Lunch, dinner (beyond candlelight dinner) & personal expenses',
    ],
    image: '/images/honeymoon-sunset.webp',
    alt: 'Romantic sunset couple overlooking turquoise ocean waters for a honeymoon candlelight escape',
  },
  {
    id: 'andaman-couple-scuba',
    destination: 'Andaman',
    title: 'Couple Escape with Boat Scuba Diving',
    route: 'Port Blair · Havelock Island',
    duration: '3 Nights / 4 Days',
    mealPlan: 'CP Plan (Bed & Breakfast)',
    category: 'Couple Adventure',
    priceLabel: '₹47,999 / couple',
    priceNote: 'Includes boat scuba & candlelight dinner · excl. GST',
    tiers: [
      {
        label: 'Couple Package',
        price: '₹47,999 / couple (excl. GST)',
        hotels: 'MK Residency or similar (2N) · Wonderland Beach Resort or similar (1N)',
      },
    ],
    summary:
      "Combines underwater exploration in Havelock\u2019s coral reefs with a private beachside candlelight dinner for two.",
    highlights: [
      '1 Boat Scuba Diving session for the couple at Havelock',
      'Romantic beachside candlelight dinner',
      'Port Blair & Havelock sightseeing with ferry transfers',
    ],
    inclusions: [
      '3 nights accommodation with daily breakfast',
      'Boat scuba diving session for the couple',
      'Candlelight dinner & inter-island cruise transfers',
    ],
    exclusions: [
      'Airfare & additional water sports',
      'Meals not mentioned & personal expenses',
    ],
    image: '/images/dest-andaman-2.webp',
    alt: 'Clear turquoise Andaman waters ideal for scuba diving',
  },
  {
    id: 'andaman-three-island',
    destination: 'Andaman',
    title: 'Andaman — Three Island Escape',
    route: 'Port Blair · Havelock · Neil Island',
    duration: '4 Nights / 5 Days',
    mealPlan: 'CPAI (Room + Breakfast)',
    category: 'Combass Special',
    priceLabel: 'From ₹16,499 / person',
    priceNote: '₹32,998 / couple (Value) · ₹40,998 / couple (3★ Comfort) · excl. GST',
    featured: true,
    tiers: [
      {
        label: 'Option 1 — Budget (Value)',
        price: '₹16,499 / person (₹32,998 / couple, excl. GST)',
        hotels: 'MK Residency (2N) · Orchid Villa (1N) · Hotel Aoscar, Neil Island (1N)',
      },
      {
        label: 'Option 2 — 3 Star (Comfort)',
        price: '₹20,499 / person (₹40,998 / couple, excl. GST)',
        hotels: 'Island Tourister (2N) · All Seasons (1N) · Laxmi Continental, Neil Island (1N)',
      },
    ],
    summary:
      'Three iconic Andaman islands in one seamless holiday: Cellular Jail, Radhanagar & Kalapathar, Bharatpur & Laxmanpur, Natural Bridge, and Chidiyatapu sunset.',
    highlights: [
      'Port Blair, Havelock & Neil Island in 5 days',
      'Natural Bridge (Howrah Bridge) & Chidiyatapu sunset',
      'All Cellular Jail entry & Light & Sound Show tickets',
    ],
    inclusions: [
      '4 nights stay under CPAI (Room + Breakfast)',
      'Port Blair – Havelock – Neil Island – Port Blair ferries',
      'Airport pickup/drop & full sightseeing transfers',
      'Cellular Jail & Light & Sound Show tickets',
    ],
    exclusions: [
      'Origin-to-Port Blair return airfare',
      'Lunch, dinner & optional scuba/snorkelling/water sports',
      'Personal expenses & force majeure / weather disruptions',
    ],
    validity: 'Price valid for 7 days from date of sharing itinerary.',
    image: '/images/dest-cellular-jail.webp',
    alt: 'Historic brick wing of Cellular Jail in Port Blair, Andaman Islands',
  },
  {
    id: 'andaman-blue-escape',
    destination: 'Andaman',
    title: '5N / 6D Blue Escape',
    route: 'Port Blair · Havelock · Neil Island',
    duration: '5 Nights / 6 Days',
    mealPlan: 'CPAI (Room + Breakfast)',
    category: 'Extended Island Holiday',
    priceLabel: 'From ₹18,999 / person',
    priceNote: '₹37,998 / couple (Value) · ₹44,998 / couple (3★ Comfort) · excl. GST',
    featured: true,
    tiers: [
      {
        label: 'Option 1 — Budget (Value)',
        price: '₹18,999 / person (₹37,998 / couple, excl. GST)',
        hotels: 'MK Residency (2N) · Orchid Villa (2N) · Hotel Aoscar, Neil Island (1N)',
      },
      {
        label: 'Option 2 — 3 Star (Comfort)',
        price: '₹22,499 / person (₹44,998 / couple, excl. GST)',
        hotels: 'Island Tourister (2N) · All Seasons (2N) · Laxmi Continental, Neil Island (1N)',
      },
    ],
    summary:
      'An unhurried six-day Andaman circuit spanning Port Blair, two nights at Havelock, and Neil Island — including an Elephant Beach boat excursion.',
    highlights: [
      'Elephant Beach Boat excursion included',
      '2 nights in Havelock + Neil Island Natural Bridge',
      'Cellular Jail, Light & Sound Show & Chidiyatapu',
    ],
    inclusions: [
      '5 nights stay under CPAI (Room + Breakfast)',
      'Port Blair – Havelock – Neil Island – Port Blair ferries',
      'Airport pickup/drop & sightseeing transfers',
      'Cellular Jail entry & Light & Sound Show tickets',
      'Elephant Beach boat excursion & Natural Bridge (low tide)',
    ],
    exclusions: [
      'Airfare from origin to Port Blair and return',
      'Lunch, dinner & optional scuba/snorkelling/water sports',
      'Personal expenses, delays, cancellations & weather extras',
    ],
    validity: 'Price valid for 7 days from date of sharing itinerary.',
    image: '/images/dest-andaman-2.webp',
    alt: 'Vibrant coral reef waters surrounding Neil Island',
  },

  // ═══════════════════════════════════════════════════════════
  //  KASHMIR (remaining 4 packages)
  // ═══════════════════════════════════════════════════════════

  {
    id: 'kashmir-couple-escape',
    destination: 'Kashmir',
    title: 'Kashmir Couple Escape',
    route: 'Srinagar · Kashmir Valley',
    duration: 'Custom / Confirm on Enquiry',
    category: 'Honeymoon / Couple',
    priceLabel: 'Price on Request',
    summary:
      'Curated romantic Kashmir brochure escape from our ready-to-sell collection. Request the complete PDF itinerary, hotel list, and seasonal pricing.',
    highlights: [
      'From Combass Holidays Kashmir brochure series',
      'Romantic valley & lakeside stays',
      'Exact dates, hotels & tariff shared on enquiry',
    ],
    image: '/images/dest-kashmir.webp',
    alt: 'Reflective Himalayan waters of Dal Lake, Srinagar, Kashmir',
  },
  {
    id: 'kashmir-signature-escape',
    destination: 'Kashmir',
    title: 'The Kashmir Signature Escape',
    route: 'Srinagar · Himalayan Circuit',
    duration: 'Custom / Confirm on Enquiry',
    category: 'Signature Holiday',
    priceLabel: 'Price on Request',
    featured: true,
    summary:
      "Flagship Kashmir itinerary showcasing the valley\u2019s iconic lakes, gardens, and alpine panoramas. Exact inclusions and rates confirmed on enquiry.",
    highlights: [
      'Signature multi-day Kashmir brochure',
      'Suitable for families & couples',
      'Live seasonal quotation on request',
    ],
    image: '/images/dest-kashmir.webp',
    alt: 'Scenic Dal Lake and mountain backdrop in Kashmir',
  },
  {
    id: 'kashmir-winter-pahalgam',
    destination: 'Kashmir',
    title: 'Kashmir Winter Snow Escape — Pahalgam Edition',
    route: 'Srinagar · Pahalgam',
    duration: 'Seasonal Winter Brochure',
    category: 'Winter Snow',
    priceLabel: 'Price on Request',
    summary:
      "Snow-season Kashmir itinerary spotlighting Pahalgam\u2019s winter valleys and alpine charm. Contact our team for current snow-season pricing.",
    highlights: [
      'Dedicated Pahalgam winter edition',
      'Ideal for winter travellers & snow seekers',
      'Full itinerary PDF shared on WhatsApp/Email',
    ],
    image: '/images/dest-pahalgam.webp',
    alt: 'Lidder River flowing through pine valleys at Betaab Valley, Pahalgam',
  },
  {
    id: 'kashmir-winter-srinagar',
    destination: 'Kashmir',
    title: 'Kashmir Winter Snow Escape — Srinagar Edition',
    route: 'Srinagar & Surroundings',
    duration: 'Seasonal Winter Brochure',
    category: 'Winter Snow',
    priceLabel: 'Price on Request',
    summary:
      "Winter escape centered around Srinagar\u2019s crisp mountain skies, serene lakes, and seasonal day excursions.",
    highlights: [
      'Dedicated Srinagar winter edition',
      'Flexible stay tiers on request',
      'Confirm hotel availability with our desk',
    ],
    image: '/images/dest-kashmir.webp',
    alt: 'Snow-dusted houseboat and Dal Lake in Srinagar winter',
  },

  // ═══════════════════════════════════════════════════════════
  //  KENYA SAFARIS (remaining 4 packages)
  // ═══════════════════════════════════════════════════════════

  {
    id: 'kenya-classic-safari',
    destination: 'Kenya',
    title: 'Kenya Classic Safari',
    route: 'Kenya Safari Circuit',
    duration: '5 Nights / 6 Days',
    category: 'Wildlife Enthusiasts',
    priceLabel: 'Price on Request',
    summary:
      'Balanced 6-day wildlife itinerary built for travellers prioritizing lion prides, cheetahs, Big Five opportunities, and savannah photography.',
    highlights: [
      'Ideal for wildlife enthusiasts',
      'Guided game-drive pacing',
      'Tailored quotation shared on enquiry',
    ],
    image: '/images/wildlife-lion.webp',
    alt: 'Male African lion resting in golden Masai Mara grasses',
  },
  {
    id: 'kenya-masai-mara-escape',
    destination: 'Kenya',
    title: 'The Masai Mara Escape',
    route: 'Kenya · Masai Mara',
    duration: '3 Nights / 4 Days',
    category: 'Safari Escape',
    priceLabel: 'Starts at ₹98,899',
    priceNote: 'Confirm availability, inclusions & applicable taxes',
    summary:
      'A focused four-day Masai Mara safari escape. Ask our travel desk to confirm the travel dates, lodge, inclusions, and final quotation.',
    highlights: [
      '3-night / 4-day Masai Mara stay',
      'Starting rate ₹98,899',
      'Availability and final details confirmed on enquiry',
    ],
    image: '/images/masai-mara-plains.webp',
    alt: 'Golden Masai Mara savannah at sunrise with acacia trees and open plains',
  },
  {
    id: 'kenya-grand-safari',
    destination: 'Kenya',
    title: 'The Kenya Grand Safari',
    route: 'Nairobi · Masai Mara · Lake Nakuru · Amboseli',
    duration: '7 Nights / 8 Days',
    category: 'Grand Circuit',
    priceLabel: 'Price on Request',
    featured: true,
    itineraryAnchor: '#grand-itinerary',
    summary:
      'Our featured 8-day multi-destination circuit uniting Nairobi, Masai Mara, Lake Nakuru flamingos & rhinos, and Amboseli beneath Mount Kilimanjaro.',
    highlights: [
      'Nairobi · Masai Mara · Lake Nakuru · Amboseli',
      'Full 8-day reference outline below',
      'Dedicated Kenya Safari Specialist desk',
    ],
    image: '/images/dest-amboseli.webp',
    alt: 'Elephant herd crossing Amboseli beneath Mount Kilimanjaro',
  },
  {
    id: 'kenya-great-migration',
    destination: 'Kenya',
    title: 'Great Migration Safari',
    route: 'Masai Mara Migration Circuit',
    duration: '6 Nights / 7 Days',
    category: 'Peak Migration',
    priceLabel: 'Price on Request',
    summary:
      'Timed around the indicative July–October Masai Mara migration period (note: river crossings depend on nature and cannot be guaranteed).',
    highlights: [
      'Indicative July–October window',
      'Mara River ecosystem exploration',
      'Confirm published park fees for travel dates',
    ],
    image: '/images/mara-river-crossing.webp',
    alt: 'Wildebeest plunging into the Mara River during migration season',
  },
  {
    id: 'kenya-luxury-safari',
    destination: 'Kenya',
    title: 'Kenya Luxury Safari',
    route: 'Masai Mara & Signature Sanctuaries',
    duration: '8 Nights / 9 Days',
    category: 'Luxury / Bespoke',
    priceLabel: 'Price on Request',
    summary:
      'Unhurried 9-day itinerary frame designed for premium travellers seeking refined planning and optional hot-air balloon arrangements.',
    highlights: [
      'Ideal for premium & luxury travellers',
      'Optional hot-air balloon safari on request',
      'Specialist line: 7845 36 7845',
    ],
    image: '/images/pkg-hot-air-balloon.webp',
    alt: 'Hot-air balloon drifting over misty golden Masai Mara plains',
  },

] as const;
