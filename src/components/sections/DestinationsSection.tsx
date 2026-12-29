import { ArrowUpRight } from 'lucide-react';
import { KENYA_DESTINATIONS } from '../../data/destinations';
import { Reveal } from '../ui/Reveal';
import { SafariImage } from '../ui/SafariImage';

interface DestinationsSectionProps {
  onExploreDestination: (destinationName: string) => void;
}

export function DestinationsSection({
  onExploreDestination,
}: DestinationsSectionProps) {
  return (
    <section
      id="destinations"
      className="section-ivory relative py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow-dark">09 — Discover Kenya Beyond Masai Mara</p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.35rem)] leading-[1.02] font-light text-[#050814]">
              Kenya Is More Than a Safari
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-5">
            <p className="text-[0.96rem] leading-relaxed text-[#475569]">
              A single Kenyan holiday can weave together wildlife, culture,
              volcanic lakes, snow-capped mountain horizons, and city experiences —
              making Kenya especially rewarding for travellers wanting more than
              one national park.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:gap-12">
          {KENYA_DESTINATIONS.map((dest, idx) => (
            <Reveal
              key={dest.id}
              delay={(idx % 2) * 0.12}
              className="group flex flex-col border-b border-[#0F1D44]/16 pb-10"
            >
              <div className="relative overflow-hidden">
                <SafariImage
                  src={dest.image}
                  alt={dest.alt}
                  aspect="4/3"
                  imgClassName="group-hover:scale-[1.04]"
                />
                <span className="absolute top-4 left-4 bg-[#050814]/85 px-3 py-1 font-mono-meta text-[0.62rem] tracking-[0.18em] text-[#93C5FD] uppercase">
                  0{idx + 1} · Kenya
                </span>
              </div>

              <div className="mt-6 flex flex-1 flex-col">
                <p className="eyebrow-dark">{dest.subtitle}</p>
                <h3 className="mt-2 font-display text-3xl font-normal text-[#050814] md:text-4xl">
                  {dest.name}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-[#475569]">
                  {dest.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {dest.highlights.map((h) => (
                    <li
                      key={h}
                      className="border border-[#0F1D44]/18 bg-[#EEF2FA]/70 px-3 py-1 text-xs font-medium text-[#0F1D44]"
                    >
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() => onExploreDestination(dest.name)}
                    className="inline-flex items-center gap-2 font-mono-meta text-[0.72rem] font-medium tracking-[0.16em] text-[#0F1D44] uppercase transition hover:text-[#1D4ED8] cursor-pointer"
                  >
                    Explore Destination
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
