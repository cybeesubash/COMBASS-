import { ArrowUpRight } from 'lucide-react';
import { BRAND } from '../../data/brand';
import { Reveal } from '../ui/Reveal';
import { SafariImage } from '../ui/SafariImage';

interface AboutSectionProps {
  onExplorePackages: () => void;
}

export function AboutSection({ onExplorePackages }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="section-white relative py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-8 overflow-hidden">
                <SafariImage
                  src="/images/dest-andaman.webp"
                  alt="Crystal blue shoreline of Radhanagar Beach in the Andaman Islands"
                  aspect="4/3"
                />
              </div>
              <div className="col-span-4 mt-10 overflow-hidden">
                <SafariImage
                  src="/images/dest-switzerland.webp"
                  alt="Alpine valley and waterfalls in Switzerland"
                  aspect="3/4"
                />
              </div>
              <div className="col-span-5 -mt-8 overflow-hidden border-4 border-white shadow-[0_20px_50px_rgba(10,17,40,0.14)]">
                <SafariImage
                  src="/images/pkg-hot-air-balloon.webp"
                  alt="Hot air balloon gliding over East African plains at sunrise"
                  aspect="4/3"
                />
              </div>
              <div className="col-span-7 flex items-center bg-[#0A1128] p-6 text-white">
                <div>
                  <p className="text-[0.68rem] font-semibold tracking-[0.2em] text-[#60A5FA] uppercase">
                    Head Office
                  </p>
                  <p className="mt-1.5 font-display text-2xl font-light text-white">
                    Nagercoil, Tamil Nadu
                  </p>
                  <p className="mt-1 text-xs text-[#B6C2D9]">
                    GSTIN: {BRAND.gstin}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:pl-8">
            <p className="eyebrow-dark">About Combass Holidays</p>
            <h2 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.2rem)] leading-[1.02] font-light text-[#050814]">
              The Combass Way
            </h2>
            <p className="mt-6 max-w-xl text-base leading-[1.82] text-[#475569]">
              Combass Holidays OPC Private Limited curates meaningful travel
              experiences, combining destination discovery, thoughtfully planned
              itineraries, and memorable journeys across domestic escapes and
              international horizons.
            </p>
            <p className="mt-4 max-w-xl text-base leading-[1.82] text-[#475569]">
              Whether you are comparing Kenya’s Masai Mara and Tanzania’s
              Serengeti for your first African safari, sailing between Port Blair,
              Havelock, and Neil Island, or exploring the snow valleys of Kashmir,
              our team pairs transparent quotations with attentive planning.
            </p>

            <div className="mt-9 grid gap-6 border-y border-[#0A1128]/12 py-6 sm:grid-cols-3">
              <div>
                <p className="font-display text-3xl font-normal text-[#1D4ED8]">
                  Domestic
                </p>
                <p className="mt-1 text-xs text-[#475569]">
                  Andaman Islands &amp; Kashmir itineraries
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-normal text-[#1D4ED8]">
                  Safaris
                </p>
                <p className="mt-1 text-xs text-[#475569]">
                  Kenya &amp; Tanzania wildlife research
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-normal text-[#1D4ED8]">
                  Tailored
                </p>
                <p className="mt-1 text-xs text-[#475569]">
                  Custom routes, stays &amp; guidance
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExplorePackages}
                className="btn-forest"
              >
                Explore Packages
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={`tel:${BRAND.phones[0].tel}`}
                className="text-sm font-medium text-[#1D4ED8] underline decoration-[#1D4ED8]/30 underline-offset-4 transition hover:text-[#050814]"
              >
                Talk to {BRAND.phones[0].display}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
