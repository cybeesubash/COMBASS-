import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../../data/brand';
import { SAFARI_PACKAGES, type SafariPackage } from '../../data/packages';
import { Reveal } from '../ui/Reveal';
import { SafariImage } from '../ui/SafariImage';

interface PackagesSectionProps {
  onEnquirePackage: (packageTitle: string) => void;
}

export function PackagesSection({ onEnquirePackage }: PackagesSectionProps) {
  const [selectedModalPkg, setSelectedModalPkg] = useState<SafariPackage | null>(
    null
  );

  const handleViewItinerary = (pkg: SafariPackage) => {
    if (pkg.itineraryAnchor) {
      document
        .querySelector(pkg.itineraryAnchor)
        ?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    setSelectedModalPkg(pkg);
  };

  return (
    <section
      id="packages"
      className="section-sand relative py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow-dark">10 — Kenya Safari Packages</p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.35rem)] leading-[1.02] font-light text-[#050814]">
              Find Your Perfect African Safari
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-5">
            <p className="text-[0.96rem] leading-relaxed text-[#475569]">
              Each package outline below is customized around your travel dates,
              preferred lodge tier, and flight schedule. Contact our Kenya Safari
              Specialist for tailored proposals and confirmed quotations.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SAFARI_PACKAGES.map((pkg, idx) => {
            const whatsappHref = buildWhatsAppUrl(
              `Hello Combass Holidays, I would like to enquire about the ${pkg.title} (${pkg.duration}). Please share a customised proposal and availability.`
            );

            return (
              <Reveal
                key={pkg.id}
                delay={(idx % 3) * 0.08}
                className={`group flex flex-col border bg-[#FFFFFF] ${
                  pkg.featured
                    ? 'border-[#2563EB] ring-1 ring-[#2563EB]/30 md:col-span-2 lg:col-span-1'
                    : 'border-[#0F1D44]/14'
                }`}
              >
                <div className="relative overflow-hidden">
                  <SafariImage
                    src={pkg.image}
                    alt={pkg.alt}
                    aspect="4/3"
                    imgClassName="group-hover:scale-[1.04]"
                  />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="bg-[#050814]/90 px-3 py-1 font-mono-meta text-[0.62rem] tracking-[0.16em] text-[#93C5FD] uppercase">
                      {pkg.duration}
                    </span>
                    {pkg.featured && (
                      <span className="bg-[#2563EB] px-3 py-1 font-mono-meta text-[0.62rem] font-semibold tracking-[0.16em] text-[#050814] uppercase">
                        Featured Route
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="eyebrow-dark">{pkg.category}</span>
                    <span className="font-mono-meta text-[0.7rem] font-medium text-[#0F1D44]">
                      {pkg.priceDisplay}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-3xl font-normal text-[#050814]">
                    {pkg.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium tracking-wide text-[#1D4ED8]">
                    Ideal for: {pkg.idealFor}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                    {pkg.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#0F1D44]/12 pt-4 text-xs text-[#0F1D44]">
                    {pkg.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2.5">
                        <span
                          className="h-1 w-1 shrink-0 rounded-full bg-[#2563EB]"
                          aria-hidden="true"
                        />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto space-y-2.5 pt-7">
                    <button
                      type="button"
                      onClick={() => onEnquirePackage(pkg.title)}
                      className="btn-forest w-full py-3 text-[0.7rem]"
                    >
                      Enquire Now
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleViewItinerary(pkg)}
                        className="btn-outline-dark px-3 py-2.5 text-[0.65rem]"
                      >
                        View Itinerary
                      </button>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 border border-[#0F1D44]/25 bg-[#FFFFFF] px-3 py-2.5 font-sans text-[0.65rem] font-semibold tracking-[0.14em] text-[#0F1D44] uppercase transition hover:border-[#2563EB] hover:bg-[#0F1D44] hover:text-[#FFFFFF]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-8 text-xs leading-relaxed text-[#475569]">
          Pricing, lodge selections, inclusions, exclusions, and day-by-day
          schedules are provided individually upon request. All listed packages
          display “Price on Request” until confirmed for your travel dates.
        </p>
      </div>

      {/* Honest itinerary-on-request dialog for non-featured packages */}
      <AnimatePresence>
        {selectedModalPkg && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedModalPkg.title} itinerary details`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedModalPkg(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050814]/80 p-5"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg border border-[#2563EB]/40 bg-[#FFFFFF] p-7 text-[#050814] md:p-9"
            >
              <button
                type="button"
                onClick={() => setSelectedModalPkg(null)}
                aria-label="Close itinerary dialog"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center border border-[#0F1D44]/20 text-[#0F1D44] hover:border-[#0F1D44] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="eyebrow-dark">{selectedModalPkg.duration}</p>
              <h3 className="mt-2 font-display text-3xl font-normal text-[#050814]">
                {selectedModalPkg.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#1D4ED8]">
                Ideal for: {selectedModalPkg.idealFor} · {selectedModalPkg.priceDisplay}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-[#475569]">
                A confirmed day-by-day itinerary, hotel selection, inclusions,
                exclusions, and quotation for this package are tailored directly
                to your travel month, party size, and budget — rather than using a
                rigid template.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedModalPkg.title;
                    setSelectedModalPkg(null);
                    onEnquirePackage(title);
                  }}
                  className="btn-forest flex-1 py-3 text-[0.7rem]"
                >
                  Request Custom Itinerary
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedModalPkg(null);
                    document
                      .querySelector('#grand-itinerary')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn-outline-dark flex-1 py-3 text-[0.7rem]"
                >
                  See 8D/7N Reference
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
