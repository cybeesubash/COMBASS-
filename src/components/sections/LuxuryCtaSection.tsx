import { ArrowUpRight, Phone } from 'lucide-react';
import { BRAND } from '../../data/brand';
import { Reveal } from '../ui/Reveal';

interface LuxuryCtaSectionProps {
  onPlanKenyaSafari: () => void;
}

export function LuxuryCtaSection({ onPlanKenyaSafari }: LuxuryCtaSectionProps) {
  return (
    <section
      aria-label="Start your journey with Combass Holidays"
      className="relative flex min-h-[68vh] w-full items-center overflow-hidden bg-[#050814] py-24 text-white"
    >
      <img
        src="/images/cta-sunset-safari.webp"
        alt="Dramatic twilight horizon over savannah acacia silhouettes"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(5,8,20,0.86) 0%, rgba(10,17,40,0.68) 50%, rgba(5,8,20,0.94) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(37,99,235,0.42) 0%, transparent 65%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center md:px-10">
        <Reveal>
          <p className="eyebrow-light">{BRAND.secondaryTagline}</p>
          <h2 className="mt-5 font-display text-[clamp(2.55rem,5.8vw,5rem)] leading-[1.02] font-light tracking-[-0.015em] text-white">
            Your Next Unforgettable Journey Starts Here.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed font-light text-[#CBD5E1] md:text-lg">
            Plan your Andaman escape, Kashmir getaway, or East African safari
            directly with Combass Holidays OPC Private Limited.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={onPlanKenyaSafari}
              className="btn-royal w-full sm:w-auto"
            >
              Plan Your Journey
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href={`tel:${BRAND.kenyaSpecialist.tel}`}
              className="btn-outline-light w-full sm:w-auto"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {BRAND.kenyaSpecialist.display}
            </a>
          </div>

          <p className="mt-7 font-mono-meta text-xs tracking-[0.2em] text-[#93C5FD]">
            {BRAND.tagline}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
