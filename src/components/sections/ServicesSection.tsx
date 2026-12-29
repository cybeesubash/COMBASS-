import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Expand,
  Globe2,
  Headphones,
  MessageCircle,
  Truck,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../../data/brand';
import {
  OFFICIAL_POSTERS,
  SERVICE_PILLARS,
  SERVICES_INTRO,
  type OfficialPoster,
  type ServicePillar,
} from '../../data/services';
import { Reveal } from '../ui/Reveal';
import { SafariImage } from '../ui/SafariImage';

interface ServicesSectionProps {
  onOpenServicesPage?: () => void;
  onExplorePackages?: () => void;
  standalone?: boolean;
}

const PILLAR_ICONS: Record<ServicePillar['id'], typeof Compass> = {
  curated: Compass,
  ground: Truck,
  international: Globe2,
  support: Headphones,
};

export function ServicesSection({
  onOpenServicesPage,
  onExplorePackages,
  standalone = false,
}: ServicesSectionProps) {
  const [selectedTab, setSelectedTab] = useState<'all' | ServicePillar['id']>('all');
  const [posterPreview, setPosterPreview] = useState<OfficialPoster | null>(null);

  const visiblePillars =
    selectedTab === 'all'
      ? SERVICE_PILLARS
      : SERVICE_PILLARS.filter((p) => p.id === selectedTab);

  return (
    <section
      id="services"
      aria-label="Our Services — Combass Holidays"
      className="section-midnight relative py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Heading + Official Overview */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow-light">End-to-End Travel Solutions</p>
            <h2 className="mt-3 font-display text-[clamp(2.5rem,5.1vw,4.35rem)] leading-[1.02] font-light text-white">
              {SERVICES_INTRO.heading}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed font-normal text-[#93C5FD]">
              “{SERVICES_INTRO.heroPitch}”
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-[0.95rem] leading-relaxed text-[#CBD5E1]">
              {SERVICES_INTRO.body}
            </p>
            {!standalone && onOpenServicesPage && (
              <button
                type="button"
                onClick={onOpenServicesPage}
                className="btn-royal mt-6 rounded-full px-6 py-3 text-[0.7rem]"
              >
                Open Full Services Page
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </Reveal>
        </div>

        {/* Interactive Service Buttons (All + 4 Pillars) */}
        <div
          role="tablist"
          aria-label="Filter Combass Holidays services"
          className="mt-12 flex flex-wrap gap-2.5 border-y border-white/14 py-5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedTab === 'all'}
            onClick={() => setSelectedTab('all')}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase transition cursor-pointer ${
              selectedTab === 'all'
                ? 'bg-[#2563EB] text-white shadow-[0_8px_24px_rgba(37,99,235,0.4)]'
                : 'border border-white/22 bg-white/5 text-[#E2E8F0] hover:border-[#60A5FA] hover:text-white'
            }`}
          >
            All Services (4)
          </button>

          {SERVICE_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id];
            const active = selectedTab === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedTab(pillar.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-[0.08em] uppercase transition cursor-pointer ${
                  active
                    ? 'bg-[#2563EB] text-white shadow-[0_8px_24px_rgba(37,99,235,0.4)]'
                    : 'border border-white/22 bg-white/5 text-[#E2E8F0] hover:border-[#60A5FA] hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {pillar.number}. {pillar.buttonLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Service Pillar Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className={`mt-12 grid gap-7 ${
              selectedTab === 'all' ? 'md:grid-cols-2' : 'grid-cols-1 lg:grid-cols-12'
            }`}
          >
            {visiblePillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id];
              const waHref = buildWhatsAppUrl(
                `Hello Combass Holidays! I would like to enquire about ${pillar.title}. Please share details and availability.`
              );

              if (selectedTab !== 'all') {
                return (
                  <div
                    key={pillar.id}
                    className="grid gap-8 border border-[#3B82F6]/45 bg-white/[0.04] p-7 md:p-10 lg:col-span-12 lg:grid-cols-12 lg:items-center"
                  >
                    <div className="lg:col-span-7">
                      <span className="inline-flex items-center gap-2 font-mono-meta text-xs tracking-[0.18em] text-[#60A5FA] uppercase">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        Service {pillar.number}
                        {pillar.subtitle ? ` · ${pillar.subtitle}` : ''}
                      </span>
                      <h3 className="mt-3 font-display text-4xl font-light text-white md:text-5xl">
                        {pillar.title}
                      </h3>
                      <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1]">
                        {pillar.description}
                      </p>

                      <ul className="mt-7 space-y-3 border-t border-white/12 pt-6 text-sm text-white">
                        {pillar.items.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-8 flex flex-wrap gap-3">
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-royal rounded-full"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          {pillar.ctaLabel}
                        </a>
                        {pillar.id === 'curated' && onExplorePackages && (
                          <button
                            type="button"
                            onClick={onExplorePackages}
                            className="btn-outline-light rounded-full"
                          >
                            View All Packages
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="lg:col-span-5">
                      <button
                        type="button"
                        onClick={() =>
                          setPosterPreview({
                            id: pillar.id,
                            title: pillar.title,
                            caption: pillar.description,
                            image: pillar.posterImage,
                            alt: pillar.posterAlt,
                          })
                        }
                        className="group relative block w-full overflow-hidden rounded-xl border border-white/20 bg-white cursor-pointer"
                        aria-label={`Open full poster for ${pillar.title}`}
                      >
                        <SafariImage
                          src={pillar.posterImage}
                          alt={pillar.posterAlt}
                          aspect="auto"
                          fit="contain"
                        />
                        <span className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#050814]/80 text-white backdrop-blur-sm transition group-hover:bg-[#1D4ED8]">
                          <Expand className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <article
                  key={pillar.id}
                  className="group flex flex-col border border-white/14 bg-white/[0.04] p-7 transition-all duration-300 hover:border-[#3B82F6]/65 hover:bg-[#1D4ED8]/10 md:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#60A5FA]/40 bg-[#1D4ED8]/22 text-[#60A5FA]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono-meta text-xs tracking-[0.2em] text-[#93C5FD]">
                      {pillar.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-3xl font-normal text-white">
                    {pillar.title}
                  </h3>
                  {pillar.subtitle && (
                    <p className="mt-1 text-xs font-medium tracking-[0.06em] text-[#60A5FA]">
                      {pillar.subtitle}
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                    {pillar.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/12 pt-5 text-sm text-[#E2E8F0]">
                    {pillar.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap gap-3 pt-7">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-[0.7rem] font-semibold tracking-[0.1em] text-white uppercase transition hover:bg-[#38BDF8] hover:text-[#050814]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {pillar.ctaLabel}
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedTab(pillar.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2.5 text-[0.7rem] font-semibold tracking-[0.1em] text-white uppercase transition hover:border-[#60A5FA] hover:text-[#93C5FD] cursor-pointer"
                    >
                      Details &amp; Poster
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Official Uncropped Combass Service Posters Gallery */}
        <div className="mt-20 border-t border-white/14 pt-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow-light">Official Service Posters</p>
              <h3 className="mt-2 font-display text-3xl font-light text-white md:text-4xl">
                Combass Service Highlights
              </h3>
            </div>
            <p className="text-xs text-[#93C5FD]">
              Tap any poster to view full size
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
            {OFFICIAL_POSTERS.map((poster) => (
              <div
                key={poster.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-white/16 bg-white/[0.04]"
              >
                <button
                  type="button"
                  onClick={() => setPosterPreview(poster)}
                  className="relative block w-full overflow-hidden bg-white text-left cursor-pointer"
                  aria-label={`View full poster: ${poster.title}`}
                >
                  <SafariImage
                    src={poster.image}
                    alt={poster.alt}
                    aspect="auto"
                    fit="contain"
                    imgClassName="transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  {/* Zoom button neatly at top-right so bottom GSTIN/phone numbers are NEVER covered */}
                  <span className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-[#050814]/80 text-white backdrop-blur-sm transition group-hover:bg-[#1D4ED8]">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
                <div className="p-4">
                  <p className="font-display text-xl font-normal text-white">
                    {poster.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                    {poster.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full-screen Poster Lightbox */}
      <AnimatePresence>
        {posterPreview && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={posterPreview.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPosterPreview(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050814]/92 p-4 md:p-8"
          >
            <button
              type="button"
              onClick={() => setPosterPreview(null)}
              aria-label="Close poster preview"
              className="absolute top-5 right-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-[#050814]/80 text-white hover:border-[#60A5FA] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              src={posterPreview.image}
              alt={posterPreview.alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[86vh] w-auto max-w-full rounded-xl border border-white/18 object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
