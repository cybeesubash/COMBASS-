import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { SafariImage } from '../ui/SafariImage';

interface DestinationItem {
  id: string;
  name: string;
  region: string;
  status: 'Packages Available' | 'Research Report' | 'Enquire for Availability';
  duration?: string;
  priceNote?: string;
  description: string;
  image: string;
  alt: string;
  actionTarget: { type: 'section' | 'enquiry'; value: string };
}

const DESTINATIONS: readonly DestinationItem[] = [
  {
    id: 'dest-kenya',
    name: 'Kenya — Masai Mara',
    region: 'East Africa',
    status: 'Research Report',
    duration: '4N / 5D to 8N / 9D',
    priceNote: 'Price on Request',
    description:
      'Open golden savannah grasslands, predator prides, the Mara River migration window, and circuits linking Nairobi, Lake Nakuru, and Amboseli.',
    image: '/images/masai-mara-plains.webp',
    alt: 'Golden Masai Mara savannah and curving Mara River at sunrise',
    actionTarget: { type: 'section', value: '#comparison' },
  },
  {
    id: 'dest-tanzania',
    name: 'Tanzania — Serengeti',
    region: 'East Africa',
    status: 'Research Report',
    duration: 'Custom Itineraries',
    priceNote: 'Price on Request',
    description:
      'Vast endless plains, granite kopjes, acacia woodlands, and the celebrated February southern Serengeti calving season.',
    image: '/images/serengeti-wilderness.webp',
    alt: 'Expansive Serengeti wilderness framed by iconic umbrella acacia trees',
    actionTarget: { type: 'section', value: '#comparison' },
  },
  {
    id: 'dest-andaman',
    name: 'Andaman Islands',
    region: 'India · Islands',
    status: 'Packages Available',
    duration: '3N / 4D to 5N / 6D',
    priceNote: 'From ₹14,999 / person*',
    description:
      'White-sand coastlines, coral reefs, Havelock & Neil Islands, Cellular Jail history, and romantic candlelight beach escapes.',
    image: '/images/dest-andaman.webp',
    alt: 'Turquoise sea and white sand shoreline at Radhanagar Beach, Andaman',
    actionTarget: { type: 'section', value: '#packages' },
  },
  {
    id: 'dest-kashmir',
    name: 'Kashmir Valley',
    region: 'India · Himalayas',
    status: 'Packages Available',
    duration: 'Custom & Seasonal',
    priceNote: 'See Packages',
    description:
      'Dal Lake houseboats, Srinagar gardens, Gulmarg snow peaks, and serene valleys of Pahalgam designed for couples and families.',
    image: '/images/dest-kashmir.webp',
    alt: 'Tranquil waters of Dal Lake framed by Himalayan mountains in Kashmir',
    actionTarget: { type: 'section', value: '#packages' },
  },
  {
    id: 'dest-dubai',
    name: 'Dubai',
    region: 'Middle East',
    status: 'Enquire for Availability',
    description:
      'Architectural landmarks, coastal luxury resorts, desert horizons, and cosmopolitan dining tailored on request.',
    image: '/images/dest-dubai.webp',
    alt: 'Dubai coastline skyline featuring iconic luxury waterfront architecture',
    actionTarget: { type: 'enquiry', value: 'Dubai' },
  },
  {
    id: 'dest-switzerland',
    name: 'Switzerland',
    region: 'Europe',
    status: 'Enquire for Availability',
    description:
      'Alpine valleys, glacial lakes, panoramic mountain rail journeys, and refined European hospitality confirmed on request.',
    image: '/images/dest-switzerland.webp',
    alt: 'Lauterbrunnen valley framed by cliffs, waterfalls, and Swiss alpine peaks',
    actionTarget: { type: 'enquiry', value: 'Switzerland' },
  },
  {
    id: 'dest-bali',
    name: 'Bali / Indonesia',
    region: 'Southeast Asia',
    status: 'Enquire for Availability',
    description:
      'Lush emerald rice terraces, island culture, private villa stays, and coastal sunsets — availability confirmed on enquiry.',
    image: '/images/dest-bali.webp',
    alt: 'Emerald green rice terraces cascading across hillsides in Ubud, Bali',
    actionTarget: { type: 'enquiry', value: 'Bali / Indonesia' },
  },
] as const;

const DESTINATION_GROUPS = [
  {
    title: 'India',
    places: [
      'Andaman',
      'Kashmir',
      'Shimla · Himachal Pradesh',
      'Meghalaya',
      'Sikkim',
      'Arunachal Pradesh',
      'Rajasthan',
      'Kerala',
      'Tamil Nadu',
    ],
  },
  {
    title: 'International',
    places: ['Kenya', 'Tanzania', 'Thailand', 'Sri Lanka', 'Bali', 'Vietnam', 'Japan'],
  },
] as const;

interface GlobalDestinationsSectionProps {
  onEnquireDestination: (destName: string) => void;
  onScrollToSection: (selector: string) => void;
}

export function GlobalDestinationsSection({
  onEnquireDestination,
  onScrollToSection,
}: GlobalDestinationsSectionProps) {
  return (
    <section
      id="destinations"
      className="section-white relative py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow-dark">Global Portfolio</p>
            <h2 className="mt-3 font-display text-[clamp(2.45rem,5vw,4.35rem)] leading-[1.02] font-light text-[#050814]">
              Where Will You Go Next?
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-[0.96rem] leading-relaxed text-[#475569]">
              Verified domestic packages for Andaman and Kashmir alongside our
              East African safari report — plus bespoke international destinations
              whose availability is confirmed directly with our travel desk.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((dest, idx) => (
            <Reveal
              key={dest.id}
              delay={(idx % 3) * 0.08}
              className={`group flex flex-col border border-[#0A1128]/10 bg-white transition-all duration-300 hover:border-[#2563EB]/45 hover:shadow-[0_22px_50px_rgba(10,17,40,0.09)] ${
                idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="relative overflow-hidden">
                <SafariImage
                  src={dest.image}
                  alt={dest.alt}
                  aspect={idx === 0 ? '16/9' : '4/3'}
                  imgClassName="group-hover:scale-[1.05]"
                />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="bg-[#050814]/86 px-3 py-1 text-[0.65rem] font-semibold tracking-[0.14em] text-[#93C5FD] uppercase backdrop-blur-sm">
                    {dest.region}
                  </span>
                  <span
                    className={`px-3 py-1 text-[0.65rem] font-semibold tracking-[0.12em] uppercase backdrop-blur-sm ${
                      dest.status === 'Packages Available'
                        ? 'bg-[#1D4ED8] text-white'
                        : dest.status === 'Research Report'
                          ? 'bg-white/92 text-[#050814]'
                          : 'bg-[#0A1128]/80 text-[#CBD5E1]'
                    }`}
                  >
                    {dest.status}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6 md:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-3xl font-normal text-[#050814]">
                    {dest.name}
                  </h3>
                  {dest.priceNote && (
                    <span className="font-mono-meta text-xs font-medium text-[#1D4ED8]">
                      {dest.priceNote}
                    </span>
                  )}
                </div>
                {dest.duration && (
                  <p className="mt-1 text-xs font-medium text-[#64748B]">
                    {dest.duration}
                  </p>
                )}
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  {dest.description}
                </p>

                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() =>
                      dest.actionTarget.type === 'section'
                        ? onScrollToSection(dest.actionTarget.value)
                        : onEnquireDestination(dest.actionTarget.value)
                    }
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#1D4ED8] uppercase transition hover:text-[#050814] cursor-pointer"
                  >
                    {dest.status === 'Enquire for Availability'
                      ? 'Confirm Availability'
                      : 'Explore More'}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid gap-8 border-y border-[#0A1128]/12 py-8 md:grid-cols-2">
          {DESTINATION_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="font-display text-2xl text-[#050814]">{group.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.places.map((place) => (
                  <button
                    key={place}
                    type="button"
                    onClick={() => onEnquireDestination(place)}
                    className="border border-[#0A1128]/16 bg-white px-3.5 py-2 text-xs font-medium text-[#0F1D44] transition hover:border-[#2563EB] hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    {place}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs text-[#64748B]">
          *Starting Andaman price refers to the 3N/4D Coastal Escape twin-sharing
          tariff (₹14,999 per person, excluding GST). Confirm availability for
          international destinations (Dubai, Switzerland, Bali) with our travel team.
        </p>
      </div>
    </section>
  );
}
