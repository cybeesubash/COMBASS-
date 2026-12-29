import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface IndexDestination {
  num: string;
  name: string;
  meta: string;
  sublabel: string;
  description: string;
  image: string;
  alt: string;
  target: string;
}

const INDEX_DESTINATIONS: readonly IndexDestination[] = [
  {
    num: '01',
    name: 'Andaman',
    meta: 'PORT BLAIR · HAVELOCK · NEIL',
    sublabel: '5 PACKAGES',
    description:
      'Turquoise beaches, Cellular Jail heritage, coral reef dives, and romantic candlelight escapes starting from ₹14,999 per person (excl. GST).',
    image: '/images/dest-andaman.webp',
    alt: 'Radhanagar Beach white sand and turquoise water in Andaman',
    target: '#packages',
  },
  {
    num: '02',
    name: 'Kashmir',
    meta: 'SRINAGAR · GULMARG · PAHALGAM',
    sublabel: '6 BROCHURES',
    description:
      'Calm mornings on Dal Lake, snow-covered slopes in Gulmarg, and glacial pine valleys across Pahalgam for couples and families.',
    image: '/images/dest-pahalgam.webp',
    alt: 'Lidder River flowing through pine valleys in Betaab Valley, Pahalgam',
    target: '#packages',
  },
  {
    num: '03',
    name: 'Kenya',
    meta: 'JULY TO OCTOBER MIGRATION',
    sublabel: '5 SAFARI OUTLINES',
    description:
      'Open savannah game drives in Masai Mara paired with Nairobi, Lake Nakuru flamingos, and Amboseli elephants beneath Kilimanjaro.',
    image: '/images/dest-amboseli.webp',
    alt: 'Elephant herd walking across Amboseli plains beneath Mount Kilimanjaro',
    target: '#comparison',
  },
  {
    num: '04',
    name: 'Tanzania',
    meta: 'FEBRUARY CALVING SEASON',
    sublabel: '14,763 SQ. KM',
    description:
      'Vast endless horizons, ancient granite kopjes, and multi-region wilderness exploration across Serengeti National Park.',
    image: '/images/serengeti-wilderness.webp',
    alt: 'Sweeping Serengeti plains dotted with acacia trees',
    target: '#comparison',
  },
  {
    num: '05',
    name: 'Switzerland',
    meta: 'CONFIRM AVAILABILITY',
    sublabel: 'BESPOKE ENQUIRY',
    description:
      'Alpine cliffs, glacial valleys, and serene mountain rail landscapes planned individually on enquiry with our travel desk.',
    image: '/images/dest-switzerland.webp',
    alt: 'Lauterbrunnen valley waterfalls and alpine cliffs in Switzerland',
    target: '#contact',
  },
  {
    num: '06',
    name: 'Bali',
    meta: 'CONFIRM AVAILABILITY',
    sublabel: 'BESPOKE ENQUIRY',
    description:
      'Emerald rice terraces, serene villas, and coastal sunsets in Indonesia — availability and pricing confirmed in writing.',
    image: '/images/dest-bali.webp',
    alt: 'Lush green rice terraces in Ubud, Bali',
    target: '#contact',
  },
] as const;

interface DestinationIndexSectionProps {
  onSelectTarget: (hash: string) => void;
}

export function DestinationIndexSection({
  onSelectTarget,
}: DestinationIndexSectionProps) {
  const [activeIdx, setActiveIdx] = useState(2); // start on Kenya
  const current = INDEX_DESTINATIONS[activeIdx];

  return (
    <section
      id="destination-index"
      aria-label="Interactive destinations index"
      className="relative flex min-h-[82vh] w-full flex-col justify-between overflow-hidden bg-[#050814] py-20 text-white md:py-24"
    >
      {/* Cross-fading full-bleed background tied to active row */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.img
            key={current.image}
            src={current.image}
            alt={current.alt}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 0.44, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(5,8,20,0.94) 0%, rgba(5,8,20,0.68) 48%, rgba(5,8,20,0.82) 100%)',
          }}
        />
      </div>

      {/* Main split content */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 gap-14 px-5 md:px-10 lg:grid-cols-12 lg:items-center lg:px-14">
        {/* Left: Numbered giant interactive destination stack */}
        <div className="lg:col-span-7">
          <div className="mb-8 flex items-center gap-2.5 font-mono-meta text-xs tracking-[0.2em] text-[#CBD5E1] uppercase">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
            <span>
              {current.num} / {String(INDEX_DESTINATIONS.length).padStart(2, '0')} · Destinations
            </span>
          </div>

          <div className="flex flex-col">
            {INDEX_DESTINATIONS.map((dest, idx) => {
              const active = idx === activeIdx;
              return (
                <div
                  key={dest.num}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className="group flex flex-wrap items-center gap-x-6 gap-y-2 py-1.5"
                >
                  <button
                    type="button"
                    onClick={() =>
                      active ? onSelectTarget(dest.target) : setActiveIdx(idx)
                    }
                    className="flex items-baseline gap-5 text-left cursor-pointer"
                  >
                    <span
                      className={`font-mono-meta text-xs transition ${
                        active ? 'text-[#38BDF8]' : 'text-white/38'
                      }`}
                    >
                      {dest.num}
                    </span>
                    <span
                      className={`font-sans text-[clamp(2.4rem,5.4vw,4.6rem)] leading-[1.02] font-semibold tracking-[-0.03em] transition-colors ${
                        active
                          ? 'text-white'
                          : 'text-white/35 group-hover:text-white/75'
                      }`}
                    >
                      {dest.name}
                    </span>
                  </button>

                  {active && (
                    <motion.div
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.28 }}
                      className="flex items-center gap-4 pl-10 sm:pl-2"
                    >
                      <div className="leading-tight">
                        <p className="font-mono-meta text-[0.65rem] font-medium tracking-[0.16em] text-white uppercase">
                          {dest.meta}
                        </p>
                        <p className="mt-1 font-mono-meta text-[0.62rem] tracking-[0.14em] text-[#93C5FD] uppercase">
                          {dest.sublabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectTarget(dest.target)}
                        aria-label={`Explore ${dest.name}`}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white transition hover:scale-105 hover:bg-[#38BDF8] hover:text-[#050814] cursor-pointer"
                      >
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Editorial promise + bottom progress line */}
        <div className="flex flex-col justify-between gap-14 lg:col-span-5 lg:items-end lg:text-right">
          <div className="max-w-md">
            <h2 className="font-sans text-[clamp(2.2rem,4vw,3.3rem)] leading-[1.06] font-semibold tracking-[-0.025em] text-white">
              Six destinations,
              <span className="mt-1 block font-display font-normal italic text-[#93C5FD]">
                one promise.
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] md:text-[0.95rem]">
              Every quotation is confirmed directly with our Nagercoil travel desk
              — real photography, transparent tariffs, and written itineraries
              before you commit.
            </p>
          </div>

          <div className="w-full max-w-sm lg:text-left">
            <p className="font-mono-meta text-xs tracking-[0.18em] text-[#93C5FD]">
              {current.num} / {String(INDEX_DESTINATIONS.length).padStart(2, '0')}
            </p>
            <div className="mt-3 flex items-center gap-0">
              {INDEX_DESTINATIONS.map((d, idx) => (
                <button
                  key={d.num}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Select ${d.name}`}
                  className="flex flex-1 items-center py-2 cursor-pointer"
                >
                  <span
                    className={`h-2 w-2 rounded-full transition ${
                      idx <= activeIdx ? 'bg-[#38BDF8]' : 'bg-white/25'
                    }`}
                  />
                  {idx < INDEX_DESTINATIONS.length - 1 && (
                    <span
                      className={`h-[2px] flex-1 transition ${
                        idx < activeIdx ? 'bg-[#2563EB]' : 'bg-white/18'
                      }`}
                    />
                  )}
                </button>
              ))}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#E2E8F0]">
              {current.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
