import { useState } from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import { BIG_FIVE } from '../../data/wildlife';
import { Reveal } from '../ui/Reveal';
import { SafariImage } from '../ui/SafariImage';

export function BigFiveSection() {
  const [selectedId, setSelectedId] = useState(BIG_FIVE[0].id);
  const active = BIG_FIVE.find((b) => b.id === selectedId) ?? BIG_FIVE[0];

  return (
    <section
      id="big-five"
      className="section-forest relative overflow-hidden py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow-light">04 — Iconic Encounters</p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.35rem)] leading-[1.02] font-light text-[#FFFFFF]">
              Meet the African Big Five
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-5">
            <p className="text-[0.96rem] leading-relaxed text-[#93C5FD]/90">
              Both Kenya’s Masai Mara and Tanzania’s Serengeti provide opportunities
              to encounter the African lion, leopard, elephant, buffalo, and
              rhinoceros. Open Mara terrain is especially renowned for lion and
              cheetah photography.
            </p>
          </Reveal>
        </div>

        {/* Interactive editorial spotlight */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <motion.div
              key={active.id}
              initial={{ opacity: 0.3, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden border border-[#93C5FD]/25"
            >
              <SafariImage
                src={active.image}
                alt={active.alt}
                aspect="4/3"
                className="bg-[#050814]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050814]/92 via-[#050814]/40 to-transparent p-6 md:p-8">
                <p className="eyebrow-light">
                  No. {active.number} · {active.latin}
                </p>
                <h3 className="mt-2 font-display text-3xl font-light text-[#FFFFFF] md:text-5xl">
                  {active.name}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#FFFFFF]/88 md:text-[0.96rem]">
                  {active.summary}
                </p>
                <p className="mt-3 font-mono-meta text-[0.66rem] tracking-[0.16em] text-[#2563EB] uppercase">
                  {active.sightingNote}
                </p>
              </div>
            </motion.div>
          </div>

          <div className="flex flex-col lg:col-span-5">
            {BIG_FIVE.map((animal) => {
              const isSelected = animal.id === active.id;
              return (
                <button
                  key={animal.id}
                  type="button"
                  onClick={() => setSelectedId(animal.id)}
                  aria-pressed={isSelected}
                  className={`group flex w-full items-center justify-between border-b py-5 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#2563EB] text-[#FFFFFF]'
                      : 'border-[#93C5FD]/18 text-[#CBD5E1] hover:border-[#93C5FD]/50 hover:text-[#FFFFFF]'
                  }`}
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={`font-mono-meta text-xs tracking-[0.18em] ${
                        isSelected ? 'text-[#2563EB]' : 'text-[#93C5FD]/60'
                      }`}
                    >
                      {animal.number}
                    </span>
                    <div>
                      <span className="block font-display text-2xl font-normal md:text-3xl">
                        {animal.name}
                      </span>
                      <span className="mt-0.5 block font-mono-meta text-[0.62rem] italic text-[#93C5FD]/70">
                        {animal.latin}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`h-2 w-2 rounded-full transition ${
                      isSelected
                        ? 'bg-[#2563EB]'
                        : 'bg-[#93C5FD]/25 group-hover:bg-[#93C5FD]/65'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}

            {/* Mandatory Rhino disclaimer */}
            <div className="mt-8 flex items-start gap-3.5 border border-[#2563EB]/35 bg-[#050814]/50 p-5">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                aria-hidden="true"
              />
              <p className="text-xs leading-relaxed text-[#93C5FD]/92">
                <strong className="font-semibold text-[#FFFFFF]">
                  Responsible Wildlife Note:
                </strong>{' '}
                Both Masai Mara and Serengeti provide opportunities to encounter
                all five species. However, rhinoceros sightings require patience
                and are never guaranteed in either destination.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
