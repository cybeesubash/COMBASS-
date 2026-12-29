export type RegionScope = 'kenya' | 'tanzania' | 'both';

export interface WildlifeEntry {
  id: string;
  name: string;
  region: RegionScope;
  regionLabel: string;
  shortDescription: string;
  image: string;
  alt: string;
  scientificName: string;
  isBigFive?: boolean;
}

export interface BigFiveEntry {
  id: string;
  number: string;
  name: string;
  latin: string;
  image: string;
  alt: string;
  summary: string;
  sightingNote: string;
}

export const KENYA_WILDLIFE: readonly WildlifeEntry[] = [
  {
    id: 'ke-lion',
    name: 'African Lion',
    scientificName: 'Panthera leo',
    region: 'kenya',
    regionLabel: 'Masai Mara',
    shortDescription:
      'Iconic apex predators frequently seen resting in prides across the Mara’s open golden grasslands.',
    image: '/images/wildlife-lion.webp',
    alt: 'Mature male African lion resting calmly in golden Masai Mara savannah grass at sunset',
    isBigFive: true,
  },
  {
    id: 'ke-cheetah',
    name: 'Cheetah',
    scientificName: 'Acinonyx jubatus',
    region: 'kenya',
    regionLabel: 'Masai Mara',
    shortDescription:
      'The wide, flat savannah plains provide favourable visibility for observing the world’s fastest land mammal.',
    image: '/images/wildlife-cheetah.webp',
    alt: 'African cheetah standing alert atop a termite mound overlooking sweeping Masai Mara grasslands',
  },
  {
    id: 'ke-leopard',
    name: 'Leopard',
    scientificName: 'Panthera pardus',
    region: 'kenya',
    regionLabel: 'Masai Mara',
    shortDescription:
      'Elusive, solitary big cats that often shelter in riverine woodlands and acacia branches during daylight.',
    image: '/images/wildlife-leopard.webp',
    alt: 'African leopard draped gracefully along a horizontal fever acacia branch at dusk',
    isBigFive: true,
  },
  {
    id: 'ke-elephant',
    name: 'African Elephant',
    scientificName: 'Loxodonta africana',
    region: 'kenya',
    regionLabel: 'Masai Mara',
    shortDescription:
      'Family herds move steadily between river corridors and grassy plains in search of browse and water.',
    image: '/images/wildlife-elephant.webp',
    alt: 'Family herd of African elephants crossing sunlit dusty East African savannah',
    isBigFive: true,
  },
  {
    id: 'ke-buffalo',
    name: 'African Buffalo',
    scientificName: 'Syncerus caffer',
    region: 'kenya',
    regionLabel: 'Masai Mara',
    shortDescription:
      'Powerful herd grazers found near wetlands, river margins, and tall grasslands throughout the reserve.',
    image: '/images/wildlife-buffalo.webp',
    alt: 'African Cape buffalo standing in soft morning mist amidst savannah reeds',
    isBigFive: true,
  },
  {
    id: 'ke-wildebeest',
    name: 'Wildebeest',
    scientificName: 'Connochaetes taurinus',
    region: 'kenya',
    regionLabel: 'Masai Mara',
    shortDescription:
      'Resident herds remain year-round, joined between July and October by hundreds of thousands during migration.',
    image: '/images/wildlife-wildebeest.webp',
    alt: 'Herd of wildebeest moving through golden dust across open savannah plains',
  },
  {
    id: 'ke-zebra',
    name: 'Zebra',
    scientificName: 'Equus quagga',
    region: 'kenya',
    regionLabel: 'Masai Mara',
    shortDescription:
      'Plains zebras graze alongside wildebeest, their contrasting coats a signature sight on East African drives.',
    image: '/images/wildlife-zebra.webp',
    alt: 'Plains zebras standing side by side in warm amber East African grassland',
  },
  {
    id: 'ke-giraffe',
    name: 'Giraffe',
    scientificName: 'Giraffa tippelskirchi',
    region: 'kenya',
    regionLabel: 'Masai Mara',
    shortDescription:
      'Towering browsers moving calmly along acacia tree lines, lending unmistakable scale to savannah horizons.',
    image: '/images/wildlife-giraffe.webp',
    alt: 'Giraffes browsing tall umbrella acacia canopies in warm late-afternoon light',
  },
  {
    id: 'ke-hippo',
    name: 'Hippo',
    scientificName: 'Hippopotamus amphibius',
    region: 'kenya',
    regionLabel: 'Masai Mara',
    shortDescription:
      'Pods gather in the deeper bends of the Mara River by day before emerging after dark to graze.',
    image: '/images/wildlife-hippo.webp',
    alt: 'Pod of hippos resting in calm sunlit waters of the Mara River at golden hour',
  },
  {
    id: 'ke-crocodile',
    name: 'Crocodile',
    scientificName: 'Crocodylus niloticus',
    region: 'kenya',
    regionLabel: 'Masai Mara',
    shortDescription:
      'Nile crocodiles bask along sandy riverbanks and play a dramatic role in seasonal Mara River crossings.',
    image: '/images/wildlife-crocodile.webp',
    alt: 'Nile crocodile resting silently along a muddy riverbank in warm late-day light',
  },
] as const;

export const TANZANIA_WILDLIFE: readonly WildlifeEntry[] = [
  {
    id: 'tz-lion',
    name: 'Lion',
    scientificName: 'Panthera leo',
    region: 'tanzania',
    regionLabel: 'Serengeti',
    shortDescription:
      'Prides inhabit both the open short-grass plains and the dramatic granite kopjes of the Serengeti.',
    image: '/images/wildlife-lion.webp',
    alt: 'African lion resting in warm golden savannah grasslands of East Africa',
    isBigFive: true,
  },
  {
    id: 'tz-leopard',
    name: 'Leopard',
    scientificName: 'Panthera pardus',
    region: 'tanzania',
    regionLabel: 'Serengeti',
    shortDescription:
      'Often observed resting in sausage trees and acacia woodlands along central Serengeti river loops.',
    image: '/images/wildlife-leopard.webp',
    alt: 'Leopard resting along an acacia tree branch overlooking dim woodland shadows',
    isBigFive: true,
  },
  {
    id: 'tz-cheetah',
    name: 'Cheetah',
    scientificName: 'Acinonyx jubatus',
    region: 'tanzania',
    regionLabel: 'Serengeti',
    shortDescription:
      'Wide, uninterrupted plains support cheetah territories, particularly across southern and central regions.',
    image: '/images/wildlife-cheetah.webp',
    alt: 'Cheetah scanning the sweeping East African savannah from a termite mound',
  },
  {
    id: 'tz-elephant',
    name: 'Elephant',
    scientificName: 'Loxodonta africana',
    region: 'tanzania',
    regionLabel: 'Serengeti',
    shortDescription:
      'Herds range widely across Serengeti woodlands, valleys, and seasonal watering holes.',
    image: '/images/wildlife-elephant.webp',
    alt: 'Elephants walking in golden light across expansive African plains',
    isBigFive: true,
  },
  {
    id: 'tz-buffalo',
    name: 'Buffalo',
    scientificName: 'Syncerus caffer',
    region: 'tanzania',
    regionLabel: 'Serengeti',
    shortDescription:
      'Large herds graze the Serengeti’s extensive grasslands, forming a key part of the Big Five.',
    image: '/images/wildlife-buffalo.webp',
    alt: 'Cape buffalo standing in cool morning mist near tall savannah grasses',
    isBigFive: true,
  },
  {
    id: 'tz-wildebeest',
    name: 'Wildebeest',
    scientificName: 'Connochaetes taurinus',
    region: 'tanzania',
    regionLabel: 'Serengeti',
    shortDescription:
      'Approximately 1.5 million wildebeest circulate through the Serengeti across its annual seasonal arc.',
    image: '/images/serengeti-calving.webp',
    alt: 'Thousands of wildebeest grazing across emerald-gold southern Serengeti plains',
  },
  {
    id: 'tz-zebra',
    name: 'Zebra',
    scientificName: 'Equus quagga',
    region: 'tanzania',
    regionLabel: 'Serengeti',
    shortDescription:
      'Hundreds of thousands accompany the wildebeest migration, grazing the taller upper grasses ahead.',
    image: '/images/wildlife-zebra.webp',
    alt: 'Plains zebras standing together across sunlit savannah grass',
  },
  {
    id: 'tz-giraffe',
    name: 'Giraffe',
    scientificName: 'Giraffa tippelskirchi',
    region: 'tanzania',
    regionLabel: 'Serengeti',
    shortDescription:
      'Common across Serengeti’s acacia woodlands, moving gracefully between scattered feeding grounds.',
    image: '/images/wildlife-giraffe.webp',
    alt: 'Giraffes reaching up into sunlit acacia branches across the plains',
  },
  {
    id: 'tz-hyena',
    name: 'Hyena',
    scientificName: 'Crocuta crocuta',
    region: 'tanzania',
    regionLabel: 'Serengeti',
    shortDescription:
      'Social, highly adaptable predators and scavengers thriving across the vast Serengeti ecosystem.',
    image: '/images/wildlife-hyena.webp',
    alt: 'Spotted hyena striding across golden Serengeti plains at dawn',
  },
  {
    id: 'tz-gazelle',
    name: 'Gazelle',
    scientificName: 'Eudorcas thomsonii',
    region: 'tanzania',
    regionLabel: 'Serengeti',
    shortDescription:
      'Agile antelopes forming huge seasonal concentrations across the short-grass plains of the park.',
    image: '/images/wildlife-gazelle.webp',
    alt: 'Thomson gazelle standing alert on sweeping Serengeti short-grass plains',
  },
] as const;

export const BIG_FIVE: readonly BigFiveEntry[] = [
  {
    id: 'b5-lion',
    number: '01',
    name: 'African Lion',
    latin: 'Panthera leo',
    image: '/images/wildlife-lion.webp',
    alt: 'Male African lion resting in golden savannah grass',
    summary:
      'The social monarch of the savannah. Masai Mara is particularly celebrated for its open terrain and lion prides, while the Serengeti supports lions across both open plains and rocky kopjes.',
    sightingNote: 'Encountered across both Masai Mara & Serengeti.',
  },
  {
    id: 'b5-leopard',
    number: '02',
    name: 'Leopard',
    latin: 'Panthera pardus',
    image: '/images/wildlife-leopard.webp',
    alt: 'African leopard resting draped along a gnarled acacia tree branch at twilight',
    summary:
      'Quiet, nocturnal, and famously elusive. Spotters search riverine tree canopies and sheltered branches along winding watercourses in both reserves.',
    sightingNote: 'Patience and guide tracking improve chances in both parks.',
  },
  {
    id: 'b5-elephant',
    number: '03',
    name: 'African Elephant',
    latin: 'Loxodonta africana',
    image: '/images/wildlife-elephant.webp',
    alt: 'African elephant herd striding gently across golden savannah plains',
    summary:
      'The largest land mammal on Earth, moving in matriarchal family herds across grasslands, acacia woodlands, and marsh corridors throughout East Africa.',
    sightingNote: 'Widely encountered; especially iconic in Amboseli as well.',
  },
  {
    id: 'b5-buffalo',
    number: '04',
    name: 'African Buffalo',
    latin: 'Syncerus caffer',
    image: '/images/wildlife-buffalo.webp',
    alt: 'Cape buffalo standing calmly amid misty East African savannah grasses',
    summary:
      'Formidable, resilient grazers often seen in cohesive herds near water sources or as solitary older bulls resting in thick shade.',
    sightingNote: 'Regularly observed in both Masai Mara & Serengeti.',
  },
  {
    id: 'b5-rhino',
    number: '05',
    name: 'Rhinoceros',
    latin: 'Diceros bicornis / Ceratotherium simum',
    image: '/images/wildlife-rhino.webp',
    alt: 'Black rhinoceros grazing peacefully in open East African sanctuary plains',
    summary:
      'The rarest member of the Big Five to encounter in the wild. In Kenya, Lake Nakuru offers additional rhino-viewing opportunities alongside the Masai Mara circuit.',
    sightingNote: 'Rhino sightings require patience and are never guaranteed.',
  },
] as const;
