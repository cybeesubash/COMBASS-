import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MapPin, ShieldCheck } from 'lucide-react';
import { BRAND } from '../../data/brand';
import { SafariImage } from '../ui/SafariImage';

interface DiscoverySearchSectionProps {
  onSearchDestination: (query: string) => void;
}

const ROTATING_WORDS = ['Safari', 'Islands', 'Valleys', 'Escapes'] as const;

const POPULAR_CHIPS = [
  { label: 'Andaman', value: 'Andaman' },
  { label: 'Kashmir', value: 'Kashmir' },
  { label: 'Kenya', value: 'Kenya' },
  { label: 'Dubai', value: 'Dubai' },
  { label: 'Switzerland', value: 'Switzerland' },
  { label: 'Bali', value: 'Bali' },
  { label: 'Thailand', value: 'Thailand' },
  { label: 'Sri Lanka', value: 'Sri Lanka' },
  { label: 'Vietnam', value: 'Vietnam' },
  { label: 'Japan', value: 'Japan' },
  { label: 'Shimla · Himachal', value: 'Shimla Himachal Pradesh' },
  { label: 'Meghalaya', value: 'Meghalaya' },
  { label: 'Sikkim', value: 'Sikkim' },
  { label: 'Arunachal Pradesh', value: 'Arunachal Pradesh' },
  { label: 'Rajasthan', value: 'Rajasthan' },
  { label: 'Kerala', value: 'Kerala' },
  { label: 'Tamil Nadu', value: 'Tamil Nadu' },
] as const;

export function DiscoverySearchSection({
  onSearchDestination,
}: DiscoverySearchSectionProps) {
  const [wordIdx, setWordIdx] = useState(0);
  const [query, setQuery] = useState('');
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const t = window.setInterval(() => {
      setWordIdx((i) => (i + 1) % ROTATING_WORDS.length);
    }, 2800);
    return () => window.clearInterval(t);
  }, [prefersReduced]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchDestination(query.trim() || 'Andaman');
  };

  return (
    <section
      id="discover"
      aria-label="Discover destinations and search tours"
      className="relative overflow-hidden bg-[#F6F8FC] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          {/* Left: Reference-inspired Display Headline + Inline Photo Pill + Floating Search Pill */}
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.16em] text-[#0A1128] uppercase">
              <span className="h-px w-6 bg-[#1D4ED8]" aria-hidden="true" />
              Curated by Combass Holidays · Nagercoil
            </p>

            <h2 className="mt-6 font-display text-[clamp(2.85rem,5.8vw,4.9rem)] leading-[1.06] font-normal tracking-[-0.02em] text-[#050814]">
              <span className="inline-flex flex-wrap items-center gap-x-4 gap-y-2">
                <span>Discover &amp;</span>
                <span className="inline-block h-[0.82em] w-[2.1em] overflow-hidden rounded-full border-2 border-white shadow-[0_8px_24px_rgba(10,17,40,0.14)] align-middle">
                  <img
                    src="/images/dest-pahalgam.webp"
                    alt="Scenic mountain river valley in Kashmir"
                    className="h-full w-full object-cover"
                  />
                </span>
              </span>
              <span className="mt-1 flex flex-wrap items-baseline gap-x-3">
                <span className="relative inline-block min-w-[3.1ch] border-b-[3px] border-[#1D4ED8] pb-0.5 text-[#1D4ED8]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROTATING_WORDS[wordIdx]}
                      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.35 }}
                      className="inline-block"
                    >
                      {ROTATING_WORDS[wordIdx]}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span>Experience</span>
              </span>
              <span className="mt-1 block">The World</span>
            </h2>

            <p className="mt-6 max-w-lg text-[0.98rem] leading-relaxed text-[#475569]">
              From the white-sand lagoons of Andaman and the snow slopes of Kashmir
              to Kenya’s sweeping savannahs — Combass Holidays designs journeys that
              turn distant places into lasting memories.
            </p>

            {/* Floating Rounded-Full Search Pill */}
            <form
              onSubmit={handleSubmit}
              className="mt-9 flex max-w-xl items-center justify-between gap-2 rounded-full border border-[#0A1128]/10 bg-white p-2 pl-6 shadow-[0_18px_45px_rgba(10,17,40,0.08)]"
            >
              <label htmlFor="dest-search-input" className="sr-only">
                Search destinations or tours
              </label>
              <input
                id="dest-search-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search destinations or tours..."
                className="w-full bg-transparent text-sm text-[#050814] placeholder:text-[#64748B] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#1D4ED8] px-6 py-3 text-xs font-semibold text-white transition hover:bg-[#2563EB] cursor-pointer"
              >
                Search
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </form>

            {/* Popular Destinations Quick Chips */}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
              <span className="font-semibold text-[#050814]">
                Popular Destinations
              </span>
              {POPULAR_CHIPS.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => onSearchDestination(chip.value)}
                  className="text-[#475569] underline decoration-transparent underline-offset-4 transition hover:text-[#1D4ED8] hover:decoration-[#1D4ED8] cursor-pointer"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Reference-inspired Staggered 3-Photo Bento + Honest Trust Badge */}
          <div className="grid grid-cols-12 gap-4 lg:col-span-6 lg:items-end">
            <div className="col-span-6 flex flex-col gap-4">
              <div className="overflow-hidden rounded-3xl shadow-[0_18px_40px_rgba(10,17,40,0.1)]">
                <SafariImage
                  src="/images/dest-switzerland.webp"
                  alt="Alpine cliffs and valley meadows in Switzerland"
                  aspect="4/3"
                />
              </div>
              <div className="overflow-hidden rounded-3xl shadow-[0_18px_40px_rgba(10,17,40,0.1)]">
                <SafariImage
                  src="/images/pkg-hot-air-balloon.webp"
                  alt="Hot air balloons floating at sunrise above the savannah"
                  aspect="4/3"
                />
              </div>
            </div>

            <div className="col-span-6 flex flex-col gap-4">
              {/* Honest verified registration badge (no fake review counts!) */}
              <div className="flex flex-col gap-1.5 rounded-2xl border border-[#0A1128]/10 bg-white p-4 shadow-[0_10px_28px_rgba(10,17,40,0.06)]">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#EEF2FA] text-[#1D4ED8]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold text-[#050814]">
                    Verified Operator
                  </span>
                </div>
                <p className="font-mono-meta text-[0.68rem] text-[#475569]">
                  GSTIN: {BRAND.gstin}
                </p>
                <p className="text-[0.7rem] text-[#64748B]">
                  16 curated itineraries &amp; custom quotes
                </p>
              </div>

              <div className="relative overflow-hidden rounded-3xl shadow-[0_22px_50px_rgba(10,17,40,0.14)]">
                <SafariImage
                  src="/images/dest-havelock.webp"
                  alt="Turquoise water and white sand at Havelock Island, Andaman"
                  aspect="4/5"
                />
                <div className="absolute right-3 bottom-3 left-3 flex items-center gap-2.5 rounded-2xl border border-white/25 bg-[#050814]/55 p-3 text-white backdrop-blur-md">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15">
                    <MapPin className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">Andaman Islands</p>
                    <p className="text-[0.68rem] text-[#CBD5E1]">
                      5 verified packages · From ₹14,999
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
