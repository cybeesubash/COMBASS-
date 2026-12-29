import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Reveal } from '../ui/Reveal';

interface YourTimeBannerSectionProps {
  onPlanJourney: () => void;
  onExplorePackages: () => void;
}

const FEATURES = [
  {
    title: 'Tailored itineraries',
    body: 'Travel plans shaped around your preferred dates, pace, and destination.',
  },
  {
    title: 'Flexible departure planning',
    body: 'Share the timing you have in mind and our desk will review available options with you.',
  },
  {
    title: 'Personal travel support',
    body: 'Direct coordination from Nagercoil across hotels, ferries, flights, and safari logistics.',
  },
] as const;

export function YourTimeBannerSection({
  onPlanJourney,
  onExplorePackages,
}: YourTimeBannerSectionProps) {
  return (
    <section
      id="on-your-time"
      aria-label="Personalised travel planning with Combass Holidays"
      className="relative flex min-h-[78vh] w-full items-center overflow-hidden bg-[#050814] py-24 text-white"
    >
      {/* Full-bleed luxury aerial / travel horizon image */}
      <img
        src="/images/pkg-hot-air-balloon.webp"
        alt="Hot air balloons ascending at sunrise over golden East African savannah"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(100deg, rgba(5,8,20,0.86) 0%, rgba(10,17,40,0.62) 48%, rgba(29,78,216,0.28) 100%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(5,8,20,0.45) 0%, transparent 30%, rgba(5,8,20,0.78) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] gap-12 px-5 md:px-10 lg:grid-cols-12 lg:items-center lg:px-14">
        {/* Left editorial typography */}
        <Reveal className="lg:col-span-6">
          <p className="text-[0.72rem] font-semibold tracking-[0.22em] text-[#93C5FD] uppercase">
            Combass Concierge, Reimagined
          </p>
          <h2 className="mt-5 font-display text-[clamp(3rem,6.4vw,5.4rem)] leading-[0.98] font-light tracking-[-0.02em] text-white">
            The world,
            <span className="block">on your time.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed font-light text-[#E2E8F0]">
            Discover a more personal way to travel. From spontaneous island
            escapes to carefully paced safaris and valley retreats.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onPlanJourney}
              className="rounded-full bg-white px-7 py-3.5 text-xs font-semibold tracking-[0.06em] text-[#050814] transition hover:bg-[#DBEAFE] cursor-pointer"
            >
              Plan Your Journey
            </button>
            <button
              type="button"
              onClick={onExplorePackages}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/45 bg-white/8 px-7 py-3.5 text-xs font-semibold tracking-[0.06em] text-white backdrop-blur-md transition hover:border-[#60A5FA] hover:bg-[#1D4ED8]/35 cursor-pointer"
            >
              Explore Packages
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        {/* Right stacked frosted-glass feature cards */}
        <div className="flex flex-col gap-4 lg:col-span-5 lg:col-start-8">
          {FEATURES.map((feat, idx) => (
            <Reveal
              key={feat.title}
              delay={idx * 0.1}
              className="rounded-2xl border border-white/24 bg-white/12 p-6 backdrop-blur-xl transition-all duration-300 hover:border-[#60A5FA]/60 hover:bg-white/18 md:p-7"
            >
              <Sparkles
                className="h-4 w-4 text-[#93C5FD]"
                aria-hidden="true"
              />
              <h3 className="mt-3 font-sans text-xl font-medium text-white">
                {feat.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#E2E8F0]/90">
                {feat.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
