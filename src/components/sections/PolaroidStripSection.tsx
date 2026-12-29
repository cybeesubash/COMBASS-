import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { LightboxModal } from '../ui/LightboxModal';
import type { LandscapeSlide } from '../../data/destinations';

const POLAROIDS: readonly (LandscapeSlide & { rotate: number; tag: string })[] = [
  {
    id: 'pol-andaman',
    country: 'Andaman Islands',
    title: 'Radhanagar Beach',
    caption: 'Andaman Islands · White sand & turquoise sea',
    image: '/images/dest-andaman.webp',
    alt: 'Radhanagar Beach coastline at Havelock Island',
    rotate: -3.5,
    tag: 'Andaman',
  },
  {
    id: 'pol-mara',
    country: 'Kenya',
    title: 'Masai Mara Sunrise',
    caption: 'Kenya · Winding Mara River & acacias',
    image: '/images/masai-mara-plains.webp',
    alt: 'Golden Masai Mara savannah plains at sunrise',
    rotate: 2.8,
    tag: 'Kenya',
  },
  {
    id: 'pol-gulmarg',
    country: 'Kashmir Valley',
    title: 'Gulmarg Snow Peaks',
    caption: 'Kashmir · Apharwat Gondola & alpine slopes',
    image: '/images/dest-gulmarg.webp',
    alt: 'Snow-covered alpine slopes in Gulmarg, Kashmir',
    rotate: -2.2,
    tag: 'Kashmir',
  },
  {
    id: 'pol-lion',
    country: 'Kenya',
    title: 'Golden Hour Pride',
    caption: 'East Africa · Big Five wildlife photography',
    image: '/images/wildlife-lion.webp',
    alt: 'Male African lion resting calmly in tall golden grass',
    rotate: 3.4,
    tag: 'Safari',
  },
  {
    id: 'pol-pahalgam',
    country: 'Kashmir Valley',
    title: 'Betaab Valley',
    caption: 'Kashmir · Glacial Lidder River & pine ridges',
    image: '/images/dest-pahalgam.webp',
    alt: 'Lidder River flowing through pine valley in Pahalgam',
    rotate: -3,
    tag: 'Kashmir',
  },
  {
    id: 'pol-jail',
    country: 'Port Blair, Andaman',
    title: 'Cellular Jail',
    caption: 'Port Blair · Historic brick heritage wing',
    image: '/images/dest-cellular-jail.webp',
    alt: 'Cellular Jail heritage building in Port Blair',
    rotate: 2.4,
    tag: 'Port Blair',
  },
  {
    id: 'pol-bali',
    country: 'Bali, Indonesia',
    title: 'Ubud Rice Terraces',
    caption: 'Bali · Enquiries confirmed on request',
    image: '/images/dest-bali.webp',
    alt: 'Emerald rice terraces in Ubud, Bali',
    rotate: -2.6,
    tag: 'Bali',
  },
] as const;

export function PolaroidStripSection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  return (
    <section
      aria-label="Combass Holidays visual postcard wall"
      className="relative overflow-hidden bg-[#F6F8FC] py-20 md:py-28"
    >
      {/* Centered outline handle pill (matching @aurevia aesthetic) */}
      <div className="mb-14 flex flex-col items-center gap-4 px-5 text-center">
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="inline-flex items-center justify-center rounded-full border border-[#0A1128]/55 bg-white px-9 py-4 font-display text-2xl font-normal text-[#050814] shadow-[0_6px_20px_rgba(10,17,40,0.05)] transition hover:border-[#1D4ED8] hover:text-[#1D4ED8] md:px-11 md:py-4.5 md:text-3xl"
        >
          @combassholidays
        </a>
        <p className="text-xs tracking-[0.14em] text-[#475569] uppercase">
          Tap any postcard to view full screen
        </p>
      </div>

      {/* Tilted white-framed Polaroid strip (no left-edge clip on smaller laptops) */}
      <div className="mx-auto flex max-w-[1680px] justify-start gap-6 overflow-x-auto no-scrollbar px-8 py-6 md:gap-8 2xl:justify-center">
        {POLAROIDS.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => setLightboxIdx(idx)}
            whileHover={{ rotate: 0, y: -12, scale: 1.05 }}
            initial={{ rotate: item.rotate }}
            transition={{ type: 'spring', stiffness: 240, damping: 20 }}
            className="group flex w-[225px] shrink-0 flex-col bg-white p-3 pb-5 text-left shadow-[0_22px_50px_rgba(10,17,40,0.14)] ring-1 ring-[#0A1128]/6 cursor-pointer md:w-[248px]"
            aria-label={`View postcard: ${item.title}`}
          >
            <div className="aspect-[4/5] w-full overflow-hidden bg-[#EEF2FA]">
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-2 px-1">
              <span className="font-display text-lg text-[#050814]">
                {item.title}
              </span>
              <span className="font-mono-meta text-[0.6rem] tracking-[0.1em] text-[#1D4ED8] uppercase">
                {item.tag}
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Hint arrows for mobile swipe */}
      <div className="mt-4 flex items-center justify-center gap-3 text-[0.68rem] tracking-[0.16em] text-[#64748B] uppercase md:hidden">
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Swipe postcards
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </div>

      <LightboxModal
        slides={POLAROIDS}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </section>
  );
}
