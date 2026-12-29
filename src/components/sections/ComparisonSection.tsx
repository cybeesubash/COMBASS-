import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AREA_METRICS, COMPARISON_ROWS, type AdvantageKey } from '../../data/comparison';
import { Reveal } from '../ui/Reveal';
import { SafariImage } from '../ui/SafariImage';

type FilterTab = 'all' | 'scale' | 'experience' | 'logistics';

const FILTER_MAP: Record<FilterTab, readonly string[]> = {
  all: COMPARISON_ROWS.map((r) => r.category),
  scale: ['Protected area', 'Approximate area', 'Relative size', 'Landscape'],
  experience: ['Wildlife viewing', 'Migration experience', 'Safari duration'],
  logistics: ['Accessibility', 'Park fees', 'Accommodation', 'Multi-destination itineraries'],
};

const STANDOUT_LABEL: Record<AdvantageKey, string> = {
  kenya: 'Kenya Advantage',
  tanzania: 'Tanzania Advantage',
  both: 'Equally Remarkable',
  depends: 'Context Dependent',
};

const STANDOUT_STYLE: Record<AdvantageKey, string> = {
  kenya: 'border-[#2563EB]/60 text-[#2563EB]',
  tanzania: 'border-[#93C5FD]/55 text-[#93C5FD]',
  both: 'border-[#FFFFFF]/35 text-[#FFFFFF]/85',
  depends: 'border-[#FFFFFF]/25 text-[#CBD5E1]',
};

export function ComparisonSection() {
  const [filter, setFilter] = useState<FilterTab>('all');
  const prefersReduced = useReducedMotion();

  const visibleRows = COMPARISON_ROWS.filter((row) =>
    FILTER_MAP[filter].includes(row.category)
  );

  // Relative visual area: sqrt proportion gives accurate perceived square area while bar shows linear 9.8x scale
  const kenyaPercent = (AREA_METRICS.kenya.areaSqKm / AREA_METRICS.tanzania.areaSqKm) * 100;

  return (
    <section
      id="comparison"
      className="section-jungle relative py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow-light">02 — Side-by-Side Comparison</p>
            <h2 className="mt-4 font-display text-[clamp(2.35rem,4.9vw,4.2rem)] leading-[1.03] font-light text-[#FFFFFF]">
              Kenya vs Tanzania:{' '}
              <span className="italic text-[#93C5FD]">Scale &amp; Substance</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-5">
            <p className="text-[0.96rem] leading-relaxed text-[#CBD5E1]">
              The Serengeti is approximately 9.8 times larger than the Masai Mara
              National Reserve. Yet a larger park does not automatically mean a
              better wildlife-viewing experience — sightings always depend on
              season, weather, wildlife movements, and guide expertise.
            </p>
          </Reveal>
        </div>

        {/* Animated Area Scale Visualization */}
        <Reveal delay={0.15} className="mt-16 border border-[#93C5FD]/20 bg-[#0F1D44]/35 p-6 md:p-10">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow-light">Geographical Scale Comparison</p>
              <h3 className="mt-2 font-display text-3xl font-light text-[#FFFFFF]">
                Approximate Protected Area
              </h3>
            </div>
            <p className="font-mono-meta text-xs tracking-[0.14em] text-[#93C5FD]">
              RATIO · 1 : 9.8 (APPROX.)
            </p>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Linear Bar Comparison */}
            <div className="space-y-8 lg:col-span-7">
              <div>
                <div className="mb-2.5 flex items-baseline justify-between">
                  <span className="text-sm font-medium tracking-wide text-[#FFFFFF]">
                    Kenya — Masai Mara National Reserve
                  </span>
                  <span className="font-mono-meta text-sm text-[#2563EB]">
                    1,510 sq. km (1x)
                  </span>
                </div>
                <div className="h-4 w-full overflow-hidden bg-[#050814]">
                  <motion.div
                    initial={prefersReduced ? { width: `${kenyaPercent}%` } : { width: 0 }}
                    whileInView={{ width: `${kenyaPercent}%` }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full bg-[#2563EB]"
                  />
                </div>
              </div>

              <div>
                <div className="mb-2.5 flex items-baseline justify-between">
                  <span className="text-sm font-medium tracking-wide text-[#FFFFFF]">
                    Tanzania — Serengeti National Park
                  </span>
                  <span className="font-mono-meta text-sm text-[#93C5FD]">
                    14,763 sq. km (~9.8x)
                  </span>
                </div>
                <div className="h-4 w-full overflow-hidden bg-[#050814]">
                  <motion.div
                    initial={prefersReduced ? { width: '100%' } : { width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 1.35, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full bg-[#93C5FD]/75"
                  />
                </div>
              </div>

              <p className="border-t border-[#93C5FD]/15 pt-5 text-sm leading-relaxed text-[#CBD5E1]">
                Note: Greater acreage offers expansive wilderness and longer
                expeditions, whereas a compact reserve allows manageable daily
                game drives and shorter itineraries. Neither size automatically
                guarantees superior sightings.
              </p>
            </div>

            {/* Proportional 2D Nested Square Visual */}
            <div className="flex flex-col items-center justify-center lg:col-span-5">
              <div
                className="relative flex aspect-square w-full max-w-[270px] items-end justify-start border border-[#93C5FD]/50 bg-[#93C5FD]/10 p-4"
                role="img"
                aria-label="Proportional square footprint comparing Serengeti 14,763 sq. km with Masai Mara 1,510 sq. km inside"
              >
                <span className="absolute top-3 left-3 font-mono-meta text-[0.62rem] tracking-[0.16em] text-[#93C5FD] uppercase">
                  Serengeti · 14,763 km²
                </span>
                {/* Inner square scaled by sqrt(1510 / 14763) ≈ 31.98% per side = exact area proportion */}
                <motion.div
                  initial={prefersReduced ? { scale: 1, opacity: 1 } : { scale: 0.65, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-[32%] w-[32%] origin-bottom-left items-center justify-center border border-[#2563EB] bg-[#2563EB]/85 p-1 text-center"
                >
                  <span className="font-mono-meta text-[0.55rem] leading-tight font-medium text-[#050814] uppercase">
                    Mara
                  </span>
                </motion.div>
              </div>
              <p className="mt-3 font-mono-meta text-[0.64rem] tracking-[0.16em] text-[#CBD5E1] uppercase">
                Proportional footprint drawn to area
              </p>
            </div>
          </div>
        </Reveal>

        {/* Image Pair Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="relative overflow-hidden border border-[#93C5FD]/20">
            <SafariImage
              src={AREA_METRICS.kenya.image}
              alt={AREA_METRICS.kenya.alt}
              aspect="16/10"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050814]/95 via-[#050814]/55 to-transparent p-6">
              <p className="eyebrow-light">Kenya</p>
              <h3 className="mt-1 font-display text-2xl text-[#FFFFFF] md:text-3xl">
                Masai Mara National Reserve
              </h3>
              <p className="mt-1.5 max-w-md text-sm text-[#CBD5E1]">
                {AREA_METRICS.kenya.summary}
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden border border-[#93C5FD]/20">
            <SafariImage
              src={AREA_METRICS.tanzania.image}
              alt={AREA_METRICS.tanzania.alt}
              aspect="16/10"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050814]/95 via-[#050814]/55 to-transparent p-6">
              <p className="eyebrow-light">Tanzania</p>
              <h3 className="mt-1 font-display text-2xl text-[#FFFFFF] md:text-3xl">
                Serengeti National Park
              </h3>
              <p className="mt-1.5 max-w-md text-sm text-[#CBD5E1]">
                {AREA_METRICS.tanzania.summary}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-b border-[#93C5FD]/20 pb-5">
          <p className="eyebrow-light">Interactive Matrix · 11 Categories</p>
          <div
            role="tablist"
            aria-label="Filter comparison categories"
            className="flex flex-wrap gap-2"
          >
            {(
              [
                ['all', 'All Categories'],
                ['scale', 'Geography & Size'],
                ['experience', 'Wildlife & Migration'],
                ['logistics', 'Access & Costs'],
              ] as const
            ).map(([key, label]) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(key)}
                  className={`px-4 py-2 font-mono-meta text-[0.68rem] tracking-[0.14em] uppercase transition cursor-pointer ${
                    active
                      ? 'bg-[#2563EB] text-[#050814] font-medium'
                      : 'border border-[#93C5FD]/28 text-[#93C5FD] hover:border-[#2563EB] hover:text-[#FFFFFF]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#93C5FD]/25">
                <th className="py-5 pr-6 font-mono-meta text-[0.68rem] font-medium tracking-[0.2em] text-[#2563EB] uppercase w-[22%]">
                  Category
                </th>
                <th className="py-5 px-6 font-display text-2xl font-normal text-[#FFFFFF] w-[30%]">
                  Kenya — Masai Mara
                </th>
                <th className="py-5 px-6 font-display text-2xl font-normal text-[#FFFFFF] w-[30%]">
                  Tanzania — Serengeti
                </th>
                <th className="py-5 pl-6 font-mono-meta text-[0.68rem] font-medium tracking-[0.2em] text-[#93C5FD] uppercase w-[18%]">
                  Balance
                </th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((row) => (
                <tr
                  key={row.category}
                  className="border-b border-[#93C5FD]/12 transition-colors hover:bg-[#0F1D44]/30"
                >
                  <td className="py-5 pr-6 align-top text-sm font-medium text-[#FFFFFF]">
                    {row.category}
                  </td>
                  <td className="py-5 px-6 align-top text-sm leading-relaxed text-[#CBD5E1]">
                    {row.kenya}
                  </td>
                  <td className="py-5 px-6 align-top text-sm leading-relaxed text-[#CBD5E1]">
                    {row.tanzania}
                  </td>
                  <td className="py-5 pl-6 align-top">
                    <span
                      className={`inline-block border px-2.5 py-1 font-mono-meta text-[0.62rem] tracking-[0.14em] uppercase ${
                        STANDOUT_STYLE[row.standout]
                      }`}
                    >
                      {STANDOUT_LABEL[row.standout]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile stacked comparison cards */}
        <div className="mt-6 space-y-4 md:hidden">
          {visibleRows.map((row) => (
            <div
              key={row.category}
              className="border border-[#93C5FD]/20 bg-[#0F1D44]/25 p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#93C5FD]/15 pb-3">
                <h3 className="font-display text-2xl font-normal text-[#FFFFFF]">
                  {row.category}
                </h3>
                <span
                  className={`border px-2 py-0.5 font-mono-meta text-[0.58rem] tracking-[0.12em] uppercase ${
                    STANDOUT_STYLE[row.standout]
                  }`}
                >
                  {STANDOUT_LABEL[row.standout]}
                </span>
              </div>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="font-mono-meta text-[0.64rem] tracking-[0.16em] text-[#2563EB] uppercase">
                    Kenya — Masai Mara
                  </dt>
                  <dd className="mt-1 leading-relaxed text-[#FFFFFF]/90">
                    {row.kenya}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-meta text-[0.64rem] tracking-[0.16em] text-[#93C5FD] uppercase">
                    Tanzania — Serengeti
                  </dt>
                  <dd className="mt-1 leading-relaxed text-[#CBD5E1]">
                    {row.tanzania}
                  </dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
