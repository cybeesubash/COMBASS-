import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand } from 'lucide-react';
import { LANDSCAPE_GALLERY } from '../../data/destinations';
import { LightboxModal } from '../ui/LightboxModal';
import { Reveal } from '../ui/Reveal';
import { SafariImage } from '../ui/SafariImage';

type CountryFilter = 'All' | 'Kenya' | 'Tanzania';

export function LandscapesGallerySection() {
  const [filter, setFilter] = useState<CountryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const railRef = useRef<HTMLDivElement>(null);

  const visibleSlides =
    filter === 'All'
      ? LANDSCAPE_GALLERY
      : LANDSCAPE_GALLERY.filter((s) => s.country === filter);

  const scrollRail = (direction: 'prev' | 'next') => {
    if (!railRef.current) return;
    const distance = Math.min(railRef.current.clientWidth * 0.78, 560);
    railRef.current.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="landscapes"
      className="section-jungle relative overflow-hidden py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="eyebrow-light">08 — Safari Landscapes</p>
            <h2 className="mt-4 font-display text-[clamp(2.35rem,4.8vw,4.15rem)] leading-[1.03] font-light text-[#FFFFFF]">
              Horizons of Light &amp; Wilderness
            </h2>
          </Reveal>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex gap-1.5" role="tablist" aria-label="Filter landscapes by country">
              {(['All', 'Kenya', 'Tanzania'] as const).map((country) => (
                <button
                  key={country}
                  type="button"
                  role="tab"
                  aria-selected={filter === country}
                  onClick={() => {
                    setFilter(country);
                    railRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                  }}
                  className={`px-4 py-2 font-mono-meta text-[0.68rem] tracking-[0.14em] uppercase transition cursor-pointer ${
                    filter === country
                      ? 'bg-[#2563EB] text-[#050814] font-medium'
                      : 'border border-[#93C5FD]/30 text-[#93C5FD] hover:border-[#2563EB]'
                  }`}
                >
                  {country}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => scrollRail('prev')}
                aria-label="Scroll landscapes left"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#93C5FD]/35 text-[#FFFFFF] transition hover:border-[#2563EB] hover:text-[#2563EB] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail('next')}
                aria-label="Scroll landscapes right"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#93C5FD]/35 text-[#FFFFFF] transition hover:border-[#2563EB] hover:text-[#2563EB] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal scroll rail */}
      <div
        ref={railRef}
        className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto no-scrollbar px-5 pb-4 md:px-10 lg:px-14"
      >
        {visibleSlides.map((slide, idx) => (
          <figure
            key={slide.id}
            className="group relative w-[84vw] max-w-[520px] shrink-0 snap-start md:w-[60vw] lg:w-[44vw]"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="relative block w-full overflow-hidden border border-[#93C5FD]/18 text-left cursor-pointer"
              aria-label={`Open full-screen view: ${slide.title}`}
            >
              <SafariImage
                src={slide.image}
                alt={slide.alt}
                aspect="16/10"
                imgClassName="group-hover:scale-[1.05]"
              />
              <span className="absolute top-4 left-4 bg-[#050814]/85 px-3 py-1 font-mono-meta text-[0.62rem] tracking-[0.18em] text-[#2563EB] uppercase">
                {slide.country}
              </span>
              <span className="absolute right-4 bottom-4 inline-flex h-9 w-9 items-center justify-center bg-[#050814]/80 text-[#FFFFFF] opacity-85 transition group-hover:bg-[#2563EB] group-hover:text-[#050814] group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
            <figcaption className="mt-4">
              <h3 className="font-display text-2xl font-normal text-[#FFFFFF] md:text-[1.75rem]">
                {slide.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#CBD5E1]">
                {slide.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      <LightboxModal
        slides={visibleSlides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
