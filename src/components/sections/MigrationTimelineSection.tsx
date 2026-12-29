import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import {
  MIGRATION_DISCLAIMER,
  MIGRATION_MONTHS,
  type MigrationFocus,
} from '../../data/migration';
import { Reveal } from '../ui/Reveal';
import { SafariImage } from '../ui/SafariImage';

const FOCUS_BADGE: Record<MigrationFocus, { label: string; style: string }> = {
  kenya: {
    label: 'Peak Window · Masai Mara (Kenya)',
    style: 'bg-[#2563EB] text-[#050814]',
  },
  tanzania: {
    label: 'Southern Cycle · Serengeti (Tanzania)',
    style: 'bg-[#93C5FD] text-[#050814]',
  },
  transition: {
    label: 'Cross-Border Transit Corridor',
    style: 'bg-[#0F1D44] text-[#FFFFFF] border border-[#2563EB]/50',
  },
};

export function MigrationTimelineSection() {
  // Default to August — peak Masai Mara migration period
  const [selectedIndex, setSelectedIndex] = useState(7);
  const current = MIGRATION_MONTHS[selectedIndex];
  const badge = FOCUS_BADGE[current.focus];

  return (
    <section
      id="migration"
      className="section-jungle relative overflow-hidden py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <p className="eyebrow-light">05 — Great Wildebeest Migration</p>
            <h2 className="mt-4 font-display text-[clamp(2.35rem,4.9vw,4.3rem)] leading-[1.03] font-light text-[#FFFFFF]">
              Witness One of Earth’s Greatest Natural Spectacles
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-4">
            <p className="text-[0.95rem] leading-relaxed text-[#CBD5E1]">
              Approximately 1.5 million wildebeest, joined by hundreds of thousands
              of zebras and gazelles, move year-round across the Serengeti–Mara
              ecosystem following rainfall and fresh grazing.
            </p>
          </Reveal>
        </div>

        {/* Interactive Month Selector Rail */}
        <div className="mt-14 border-y border-[#93C5FD]/20 py-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1" role="tablist" aria-label="Select migration month">
            {MIGRATION_MONTHS.map((m) => {
              const active = m.index === selectedIndex;
              const isKenyaPeak = m.index >= 6 && m.index <= 9;
              return (
                <button
                  key={m.month}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedIndex(m.index)}
                  className={`relative flex min-w-[76px] flex-1 flex-col items-center px-3 py-3 text-center transition cursor-pointer ${
                    active
                      ? 'bg-[#2563EB] text-[#050814]'
                      : 'text-[#CBD5E1] hover:bg-[#0F1D44]/50 hover:text-[#FFFFFF]'
                  }`}
                >
                  <span className="font-mono-meta text-[0.72rem] font-medium tracking-[0.14em] uppercase">
                    {m.short}
                  </span>
                  <span
                    className={`mt-1.5 h-1 w-6 rounded-full ${
                      active
                        ? 'bg-[#050814]'
                        : isKenyaPeak
                          ? 'bg-[#2563EB]/85'
                          : m.index === 1
                            ? 'bg-[#93C5FD]/85'
                            : 'bg-[#FFFFFF]/15'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-meta text-[0.62rem] tracking-[0.14em] text-[#CBD5E1] uppercase">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-4 rounded-full bg-[#2563EB]" aria-hidden="true" />
              Jul–Oct: Kenya Mara Peak
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-4 rounded-full bg-[#93C5FD]" aria-hidden="true" />
              Feb: Tanzania Calving Season
            </span>
          </div>
        </div>

        {/* Active Month Spotlight + Stylized Migration Loop Map */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Details & photo */}
          <motion.div
            key={current.month}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden border border-[#93C5FD]/20">
              <SafariImage
                src={current.image}
                alt={current.alt}
                aspect="16/10"
              />
              <span
                className={`absolute top-4 left-4 px-3 py-1 font-mono-meta text-[0.62rem] font-medium tracking-[0.16em] uppercase ${badge.style}`}
              >
                {badge.label}
              </span>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div>
                <p className="eyebrow-light">{current.seasonLabel}</p>
                <h3 className="mt-1 font-display text-4xl font-light text-[#FFFFFF] md:text-5xl">
                  {current.month}
                </h3>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label="Previous month"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + MIGRATION_MONTHS.length) %
                        MIGRATION_MONTHS.length
                    )
                  }
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#93C5FD]/35 text-[#93C5FD] transition hover:border-[#2563EB] hover:text-[#FFFFFF] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next month"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % MIGRATION_MONTHS.length)
                  }
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#93C5FD]/35 text-[#93C5FD] transition hover:border-[#2563EB] hover:text-[#FFFFFF] cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <p className="mt-4 text-[0.96rem] leading-relaxed text-[#CBD5E1]">
              {current.description}
            </p>

            <div className="mt-6 grid gap-4 border-t border-[#93C5FD]/18 pt-6 sm:grid-cols-2">
              <div className="border-l-2 border-[#2563EB] pl-4">
                <p className="font-mono-meta text-[0.64rem] tracking-[0.16em] text-[#2563EB] uppercase">
                  Kenya — Masai Mara
                </p>
                <p className="mt-1 font-display text-2xl font-normal text-[#FFFFFF]">
                  {current.kenya}
                </p>
              </div>
              <div className="border-l-2 border-[#93C5FD]/65 pl-4">
                <p className="font-mono-meta text-[0.64rem] tracking-[0.16em] text-[#93C5FD] uppercase">
                  Tanzania — Serengeti
                </p>
                <p className="mt-1 font-display text-2xl font-normal text-[#FFFFFF]">
                  {current.tanzania}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Stylized Conceptual Ecosystem Loop Illustration */}
          <div className="flex flex-col border border-[#93C5FD]/20 bg-[#0F1D44]/28 p-5 md:p-7 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[#93C5FD]/15 pb-3.5">
              <div>
                <p className="eyebrow-light">Conceptual Ecosystem Loop</p>
                <p className="mt-0.5 text-xs text-[#CBD5E1]">
                  Schematic direction of annual movement (not to GPS scale)
                </p>
              </div>
              <span className="font-mono-meta text-[0.68rem] tracking-[0.16em] text-[#2563EB] uppercase">
                {current.short}
              </span>
            </div>

            <div className="mt-4 w-full">
              <svg
                viewBox="0 0 1000 560"
                className="h-auto w-full"
                role="img"
                aria-label={`Conceptual Serengeti-Mara migration loop showing approximate herd focus for ${current.month}`}
              >
                {/* Soft contour rings */}
                <ellipse
                  cx="520"
                  cy="285"
                  rx="360"
                  ry="225"
                  fill="none"
                  stroke="#93C5FD"
                  strokeOpacity="0.1"
                  strokeWidth="1"
                />
                <ellipse
                  cx="520"
                  cy="285"
                  rx="265"
                  ry="165"
                  fill="none"
                  stroke="#93C5FD"
                  strokeOpacity="0.08"
                  strokeWidth="1"
                />

                {/* Country divider (schematic border) */}
                <line
                  x1="120"
                  y1="185"
                  x2="880"
                  y2="185"
                  stroke="#2563EB"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  strokeDasharray="6 8"
                />
                <text
                  x="130"
                  y="168"
                  fill="#2563EB"
                  fontSize="16"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="3"
                >
                  KENYA · MASAI MARA
                </text>
                <text
                  x="130"
                  y="214"
                  fill="#93C5FD"
                  fontSize="16"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="3"
                  opacity="0.85"
                >
                  TANZANIA · SERENGETI
                </text>

                {/* Stylized Mara River arc */}
                <path
                  d="M 270 115 C 380 155, 480 115, 585 150 C 660 175, 725 140, 775 110"
                  fill="none"
                  stroke="#6BA39E"
                  strokeOpacity="0.55"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <text
                  x="705"
                  y="95"
                  fill="#9BC7C2"
                  fontSize="13"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="2"
                >
                  MARA RIVER
                </text>

                {/* Annual Migration Cycle Path */}
                <path
                  d="M 640 455 C 720 480, 650 450, 610 430 C 520 390, 405 340, 350 300 C 315 265, 390 245, 470 155 C 515 95, 595 90, 635 135 C 685 190, 695 290, 660 380 Z"
                  fill="#2563EB"
                  fillOpacity="0.06"
                  stroke="#2563EB"
                  strokeOpacity="0.72"
                  strokeWidth="2.5"
                  strokeDasharray="10 7"
                />

                {/* Region markers */}
                <g fill="#93C5FD" fontFamily="IBM Plex Mono, monospace" fontSize="13" letterSpacing="1.6">
                  <circle cx="545" cy="100" r="5" fill="#2563EB" />
                  <text x="515" y="72" textAnchor="middle" fill="#FFFFFF">
                    PEAK MARA (JUL–OCT)
                  </text>

                  <circle cx="345" cy="300" r="4" fill="#93C5FD" opacity="0.75" />
                  <text x="245" y="305" textAnchor="middle" opacity="0.85">
                    WESTERN CORRIDOR
                  </text>

                  <circle cx="660" cy="465" r="5" fill="#93C5FD" />
                  <text x="660" y="505" textAnchor="middle" fill="#FFFFFF">
                    CALVING · SOUTH (JAN–MAR)
                  </text>

                  <text x="775" y="310" textAnchor="middle" opacity="0.75">
                    NOV–DEC SOUTH
                  </text>
                </g>

                {/* Animated active month indicator */}
                <motion.g
                  animate={{ x: current.mapPoint.x, y: current.mapPoint.y }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                >
                  <circle r="24" fill="#2563EB" fillOpacity="0.24" />
                  <circle r="11" fill="#2563EB" stroke="#050814" strokeWidth="3" />
                  <circle r="3.5" fill="#050814" />
                </motion.g>
              </svg>
            </div>

            <p className="mt-2 border-t border-[#93C5FD]/15 pt-4 text-xs leading-relaxed text-[#CBD5E1]">
              <strong className="text-[#FFFFFF]">Indicative Note:</strong>{' '}
              Kenya’s Masai Mara typically welcomes migration herds around July
              through October. Tanzania offers the southern calving season around
              February.
            </p>
          </div>
        </div>

        {/* Full disclaimer banner */}
        <div className="mt-10 flex items-start gap-3.5 border border-[#2563EB]/30 bg-[#0F1D44]/25 p-5">
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
            aria-hidden="true"
          />
          <p className="text-xs leading-relaxed text-[#93C5FD]/90">
            {MIGRATION_DISCLAIMER}
          </p>
        </div>
      </div>
    </section>
  );
}
