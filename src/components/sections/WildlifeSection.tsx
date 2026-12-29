import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  KENYA_WILDLIFE,
  TANZANIA_WILDLIFE,
  type WildlifeEntry,
} from '../../data/wildlife';
import { Reveal } from '../ui/Reveal';
import { SafariImage } from '../ui/SafariImage';

type TabKey = 'kenya' | 'tanzania';

function WildlifeCard({ item, index }: { item: WildlifeEntry; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.28) }}
      className="group flex flex-col border-b border-[#0F1D44]/15 pb-6"
    >
      <div className="relative overflow-hidden">
        <SafariImage
          src={item.image}
          alt={item.alt}
          aspect="4/3"
          imgClassName="group-hover:scale-[1.06]"
        />
        {item.isBigFive && (
          <span className="absolute top-3.5 left-3.5 bg-[#050814]/88 px-2.5 py-1 font-mono-meta text-[0.58rem] tracking-[0.18em] text-[#2563EB] uppercase">
            Big Five
          </span>
        )}
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h3 className="font-display text-2xl font-normal text-[#050814] md:text-[1.7rem]">
          {item.name}
        </h3>
        <span className="font-mono-meta text-[0.62rem] italic text-[#1D4ED8]">
          {item.regionLabel}
        </span>
      </div>
      <p className="mt-0.5 font-mono-meta text-[0.62rem] tracking-[0.06em] text-[#475569] italic">
        {item.scientificName}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-[#475569]">
        {item.shortDescription}
      </p>
    </motion.article>
  );
}

export function WildlifeSection() {
  const [activeRegion, setActiveRegion] = useState<TabKey>('kenya');
  const entries = activeRegion === 'kenya' ? KENYA_WILDLIFE : TANZANIA_WILDLIFE;

  return (
    <section
      id="wildlife"
      className="section-ivory relative py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow-dark">03 — Wildlife Experience</p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.35rem)] leading-[1.02] font-light text-[#050814]">
              The Wild Heart of Africa
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-5">
            <p className="text-[0.96rem] leading-relaxed text-[#475569]">
              Kenya’s advantage is not a claim that it holds more animals. Both
              Masai Mara and Serengeti shelter extraordinary predator and herbivore
              populations — the Mara simply frames them within a compact landscape
              suited to shorter safari itineraries.
            </p>
          </Reveal>
        </div>

        {/* Region switcher */}
        <div className="mt-14 flex flex-col gap-4 border-y border-[#0F1D44]/15 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Choose safari destination wildlife list"
            className="flex gap-2"
          >
            {(
              [
                ['kenya', 'Kenya — Masai Mara (10)'],
                ['tanzania', 'Tanzania — Serengeti (10)'],
              ] as const
            ).map(([key, label]) => {
              const selected = activeRegion === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveRegion(key)}
                  className={`px-5 py-2.5 font-mono-meta text-[0.7rem] tracking-[0.14em] uppercase transition cursor-pointer ${
                    selected
                      ? 'bg-[#0F1D44] text-[#FFFFFF]'
                      : 'border border-[#0F1D44]/25 text-[#0F1D44] hover:border-[#0F1D44]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <p className="font-mono-meta text-[0.68rem] tracking-[0.14em] text-[#1D4ED8] uppercase">
            {activeRegion === 'kenya'
              ? 'Open grasslands & Mara River species'
              : 'Plains, woodlands & kopje ecosystem'}
          </p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeRegion}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-12 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
          >
            {entries.map((item, idx) => (
              <WildlifeCard key={item.id} item={item} index={idx} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
