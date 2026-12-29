import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import {
  ITINERARY_DISCLAIMER,
  KENYA_GRAND_ITINERARY,
} from '../../data/packages';
import { Reveal } from '../ui/Reveal';
import { SafariImage } from '../ui/SafariImage';

interface GrandItinerarySectionProps {
  onEnquireGrandSafari: () => void;
}

export function GrandItinerarySection({
  onEnquireGrandSafari,
}: GrandItinerarySectionProps) {
  const [activeDay, setActiveDay] = useState(0);
  const current = KENYA_GRAND_ITINERARY[activeDay];

  return (
    <section
      id="grand-itinerary"
      className="section-forest relative overflow-hidden py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <p className="eyebrow-light">11 — Featured Reference Itinerary</p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.35rem)] leading-[1.02] font-light text-[#FFFFFF]">
              The Kenya Grand Safari
            </h2>
            <p className="mt-3 font-mono-meta text-xs tracking-[0.2em] text-[#2563EB] uppercase">
              8 Days / 7 Nights · Nairobi → Masai Mara → Lake Nakuru → Amboseli →
              Nairobi
            </p>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-4 lg:text-right">
            <button
              type="button"
              onClick={onEnquireGrandSafari}
              className="btn-gold"
            >
              Request This Itinerary
            </button>
          </Reveal>
        </div>

        {/* Route diagram strip */}
        <div className="mt-14 overflow-x-auto no-scrollbar border-y border-[#93C5FD]/20 py-5">
          <div className="flex min-w-[640px] items-center justify-between gap-2">
            {[
              { stop: 'Nairobi', days: 'Day 1–2', targetDay: 0 },
              { stop: 'Masai Mara', days: 'Day 3–4', targetDay: 2 },
              { stop: 'Lake Nakuru', days: 'Day 5', targetDay: 4 },
              { stop: 'Amboseli', days: 'Day 6–7', targetDay: 5 },
              { stop: 'Nairobi', days: 'Day 8', targetDay: 7 },
            ].map((node, i, arr) => (
              <div key={`${node.stop}-${node.days}`} className="flex flex-1 items-center">
                <button
                  type="button"
                  onClick={() => setActiveDay(node.targetDay)}
                  className="group flex shrink-0 flex-col items-center text-center cursor-pointer"
                >
                  <span
                    className={`h-3 w-3 rounded-full border-2 transition ${
                      activeDay >= node.targetDay &&
                      (i === arr.length - 1 || activeDay < arr[i + 1].targetDay)
                        ? 'border-[#2563EB] bg-[#2563EB]'
                        : 'border-[#93C5FD]/60 bg-transparent group-hover:border-[#2563EB]'
                    }`}
                  />
                  <span className="mt-2 font-display text-xl text-[#FFFFFF]">
                    {node.stop}
                  </span>
                  <span className="font-mono-meta text-[0.6rem] tracking-[0.16em] text-[#93C5FD]/80 uppercase">
                    {node.days}
                  </span>
                </button>
                {i < arr.length - 1 && (
                  <span
                    className="mx-3 h-px flex-1 bg-gradient-to-r from-[#2563EB]/60 via-[#93C5FD]/35 to-[#2563EB]/60"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Day-by-Day split */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Timeline list */}
          <div className="flex flex-col lg:col-span-5">
            {KENYA_GRAND_ITINERARY.map((item, idx) => {
              const active = idx === activeDay;
              return (
                <button
                  key={item.day}
                  type="button"
                  onClick={() => setActiveDay(idx)}
                  aria-pressed={active}
                  className={`flex items-start gap-5 border-b py-4 text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-[#2563EB] text-[#FFFFFF]'
                      : 'border-[#93C5FD]/16 text-[#CBD5E1] hover:border-[#93C5FD]/45 hover:text-[#FFFFFF]'
                  }`}
                >
                  <span
                    className={`mt-1 shrink-0 font-mono-meta text-[0.68rem] tracking-[0.18em] uppercase ${
                      active ? 'text-[#2563EB]' : 'text-[#93C5FD]/60'
                    }`}
                  >
                    {item.label}
                  </span>
                  <div>
                    <span className="block font-display text-xl font-normal leading-snug md:text-2xl">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block font-mono-meta text-[0.6rem] tracking-[0.14em] text-[#93C5FD]/65 uppercase">
                      {item.location}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Spotlight Card */}
          <div className="lg:sticky lg:top-28 lg:col-span-7">
            <motion.div
              key={current.day}
              initial={{ opacity: 0.35, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border border-[#93C5FD]/25 bg-[#050814]"
            >
              <SafariImage src={current.image} alt={current.alt} aspect="16/10" />
              <div className="p-7 md:p-9">
                <p className="eyebrow-light">
                  {current.label} · {current.location}
                </p>
                <h3 className="mt-2 font-display text-3xl font-light text-[#FFFFFF] md:text-4xl">
                  {current.title}
                </h3>
                <p className="mt-4 max-w-2xl text-[0.96rem] leading-relaxed text-[#CBD5E1]">
                  {current.summary}
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="mt-12 flex items-start gap-3.5 border border-[#2563EB]/30 bg-[#050814]/50 p-5">
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
            aria-hidden="true"
          />
          <p className="text-xs leading-relaxed text-[#93C5FD]/92">
            {ITINERARY_DISCLAIMER}
          </p>
        </div>
      </div>
    </section>
  );
}
