export interface KenyaDestination {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  highlights: readonly string[];
  image: string;
  alt: string;
}

export interface LandscapeSlide {
  id: string;
  country: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export const KENYA_DESTINATIONS: readonly KenyaDestination[] = [
  {
    id: 'nairobi',
    name: 'Nairobi',
    subtitle: 'Gateway of Culture & Urban Wildlife',
    description:
      'Kenya’s cosmopolitan capital seamlessly links international arrivals with wildlife sanctuaries and rich cultural heritage before heading into the bush.',
    highlights: [
      'Giraffe Centre',
      'Nairobi National Park',
      'Karen Blixen Museum',
      'Bomas of Kenya',
    ],
    image: '/images/dest-nairobi.webp',
    alt: 'Nairobi skyline framed beyond golden grasslands and giraffes in Nairobi National Park',
  },
  {
    id: 'masai-mara',
    name: 'Masai Mara',
    subtitle: 'Iconic Savannah & Migration Stage',
    description:
      'Open golden grasslands and winding Mara River systems deliver remarkable predator visibility, classic safari drives, and rich cultural heritage.',
    highlights: [
      'Big Five wildlife',
      'Game drives',
      'Maasai cultural experiences',
      'Optional hot-air balloon safaris',
    ],
    image: '/images/masai-mara-plains.webp',
    alt: 'Sunrise over golden Masai Mara plains and winding Mara River with flat-top acacias',
  },
  {
    id: 'lake-nakuru',
    name: 'Lake Nakuru',
    subtitle: 'Rift Valley Birdlife & Rhino Sanctuary',
    description:
      'A scenic Rift Valley destination adding striking contrast to savannah game drives with lakeside birdlife and protected rhino habitats.',
    highlights: [
      'Birdlife & flamingos',
      'White & black rhinoceros',
      'Rothschild’s giraffes',
    ],
    image: '/images/dest-lake-nakuru.webp',
    alt: 'Lake Nakuru tranquil waters edged by acacia forest and distant pink flamingos',
  },
  {
    id: 'amboseli',
    name: 'Amboseli',
    subtitle: 'Elephant Country Beneath Kilimanjaro',
    description:
      'Famous for large elephant herds moving across sweeping plains framed by dramatic views of Mount Kilimanjaro — a dream for photographers.',
    highlights: [
      'Large elephant herds',
      'Mount Kilimanjaro views',
      'Photography opportunities',
      'African savannah landscapes',
    ],
    image: '/images/dest-amboseli.webp',
    alt: 'Large herd of African elephants crossing Amboseli plains beneath snow-capped Mount Kilimanjaro',
  },
] as const;

export const LANDSCAPE_GALLERY: readonly LandscapeSlide[] = [
  {
    id: 'land-ke-grasslands',
    country: 'Kenya',
    title: 'Golden Grasslands',
    caption: 'Endless amber savannah horizons offering clear open-terrain wildlife visibility.',
    image: '/images/hero-savannah.webp',
    alt: 'Golden East African savannah grasslands at sunset with elephants and giraffes',
  },
  {
    id: 'land-ke-acacia',
    country: 'Kenya',
    title: 'Acacia Trees & Mara River',
    caption: 'Solitary umbrella acacias overlooking winding river bends lined with riparian shade.',
    image: '/images/masai-mara-plains.webp',
    alt: 'Flat-top acacia trees and curving Mara River glowing in morning sunrise',
  },
  {
    id: 'land-ke-crossing',
    country: 'Kenya',
    title: 'Migration Landscapes',
    caption: 'Dust-filled banks and sweeping river corridors during the July–October window.',
    image: '/images/mara-river-crossing.webp',
    alt: 'Wildebeest crossing churning waters of the Mara River in backlit golden dust',
  },
  {
    id: 'land-ke-prides',
    country: 'Kenya',
    title: 'Lion Prides',
    caption: 'Classic East African predator photography across sunlit tall grasses.',
    image: '/images/wildlife-lion.webp',
    alt: 'Male African lion resting in tall golden Masai Mara grasses',
  },
  {
    id: 'land-ke-cheetah',
    country: 'Kenya',
    title: 'Cheetahs on the Plains',
    caption: 'Elevated termite mounds serve as natural lookout points across open grassland.',
    image: '/images/wildlife-cheetah.webp',
    alt: 'Cheetah watching over sunlit Masai Mara plains from a termite mound',
  },
  {
    id: 'land-tz-kopjes',
    country: 'Tanzania',
    title: 'Vast Wilderness & Rocky Kopjes',
    caption: 'Ancient granite outcrops rising from immense horizons across the Serengeti.',
    image: '/images/serengeti-wilderness.webp',
    alt: 'Vast Serengeti plains punctuated by ancient granite kopjes and acacia woodlands',
  },
  {
    id: 'land-tz-calving',
    country: 'Tanzania',
    title: 'Extensive Grasslands',
    caption: 'Emerald-gold short-grass plains sustaining massive seasonal herds around February.',
    image: '/images/serengeti-calving.webp',
    alt: 'Thousands of wildebeest and zebras grazing across southern Serengeti plains',
  },
  {
    id: 'land-tz-woodlands',
    country: 'Tanzania',
    title: 'Acacia Woodlands',
    caption: 'Extended woodland habitats sheltering leopards, giraffes, and wide-ranging herds.',
    image: '/images/wildlife-leopard.webp',
    alt: 'African leopard resting on an acacia branch surrounded by deep woodland foliage',
  },
] as const;
