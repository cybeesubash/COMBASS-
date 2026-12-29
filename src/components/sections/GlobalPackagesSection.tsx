import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../../data/brand';
import { CATALOG_PACKAGES, type CatalogPackage } from '../../data/catalog';
import { Reveal } from '../ui/Reveal';
import { SafariImage } from '../ui/SafariImage';

type DestTab = 'All' | 'Andaman' | 'Kashmir' | 'Kenya';
const PER_PAGE = 4;

interface GlobalPackagesSectionProps {
  onEnquirePackage: (title: string, destination: string) => void;
}

export function GlobalPackagesSection({
  onEnquirePackage,
}: GlobalPackagesSectionProps) {
  const [tab, setTab] = useState<DestTab>('All');
  const [page, setPage] = useState(1);
  const [showAll, setShowAll] = useState(false);
  const [detailPkg, setDetailPkg] = useState<CatalogPackage | null>(null);

  const filtered =
    tab === 'All'
      ? CATALOG_PACKAGES
      : CATALOG_PACKAGES.filter((p) => p.destination === tab);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const usePagination = tab === 'All' && !showAll;
  const visible = usePagination
    ? filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)
    : filtered;

  const counts = {
    All: CATALOG_PACKAGES.length,
    Andaman: CATALOG_PACKAGES.filter((p) => p.destination === 'Andaman').length,
    Kashmir: CATALOG_PACKAGES.filter((p) => p.destination === 'Kashmir').length,
    Kenya: CATALOG_PACKAGES.filter((p) => p.destination === 'Kenya').length,
  };

  const changeTab = (next: DestTab) => {
    setTab(next);
    setPage(1);
  };

  return (
    <section
      id="packages"
      className="section-ice relative py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow-dark">
              Curated Packages Catalog {usePagination ? `· Page ${page} of ${totalPages}` : ''}
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.45rem,5vw,4.35rem)] leading-[1.02] font-light text-[#050814]">
              Find Your Perfect Journey
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-[0.95rem] leading-relaxed text-[#475569]">
              Compiled directly from Combass Holidays’ Andaman, Kashmir, and Kenya
              brochures &amp; research report. Verified prices appear where published;
              other packages show “Price on Request”.
            </p>
          </Reveal>
        </div>

        {/* Category filter tabs + pagination view toggle */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-y border-[#0A1128]/12 py-4">
          <div
            role="tablist"
            aria-label="Filter travel packages by destination"
            className="flex flex-wrap gap-2"
          >
            {(['All', 'Andaman', 'Kashmir', 'Kenya'] as const).map((key) => {
              const active = tab === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => changeTab(key)}
                  className={`px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase transition cursor-pointer ${
                    active
                      ? 'bg-[#1D4ED8] text-white shadow-[0_6px_18px_rgba(29,78,216,0.28)]'
                      : 'border border-[#0A1128]/18 bg-white text-[#0A1128] hover:border-[#1D4ED8] hover:text-[#1D4ED8]'
                  }`}
                >
                  {key} ({counts[key]})
                </button>
              );
            })}
          </div>

          {tab === 'All' && (
            <button
              type="button"
              onClick={() => {
                setShowAll((prev) => !prev);
                setPage(1);
              }}
              className="rounded-full border border-[#1D4ED8]/35 bg-white px-4 py-2 text-[0.7rem] font-semibold tracking-[0.1em] text-[#1D4ED8] uppercase transition hover:bg-[#1D4ED8] hover:text-white cursor-pointer"
            >
              {showAll ? 'Paginate (4 Pages)' : `Show All (${CATALOG_PACKAGES.length})`}
            </button>
          )}
        </div>

        {/* Grid of packages */}
        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-4">
          {visible.map((pkg) => {
            const waHref = buildWhatsAppUrl(
              `Hello Combass Holidays, I would like to enquire about the ${pkg.destination} package: ${pkg.title} (${pkg.duration}). Please share availability and final quotation.`
            );

            return (
              <article
                key={pkg.id}
                className={`group flex flex-col border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(10,17,40,0.09)] ${
                  pkg.featured
                    ? 'border-[#2563EB]/60 ring-1 ring-[#2563EB]/20'
                    : 'border-[#0A1128]/12'
                }`}
              >
                <div className="relative overflow-hidden">
                  <SafariImage
                    src={pkg.image}
                    alt={pkg.alt}
                    aspect="4/3"
                    imgClassName="group-hover:scale-[1.05]"
                  />
                  <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
                    <span className="bg-[#050814]/88 px-2.5 py-1 text-[0.62rem] font-semibold tracking-[0.14em] text-[#93C5FD] uppercase">
                      {pkg.destination}
                    </span>
                    <span className="bg-white/92 px-2.5 py-1 text-[0.62rem] font-semibold tracking-[0.1em] text-[#050814]">
                      {pkg.duration}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-[0.66rem] font-semibold tracking-[0.14em] text-[#1D4ED8] uppercase">
                      {pkg.category}
                    </span>
                    <span className="font-mono-meta text-xs font-semibold text-[#050814]">
                      {pkg.priceLabel}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-[1.75rem] leading-tight font-normal text-[#050814]">
                    {pkg.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#64748B]">
                    {pkg.route}
                  </p>
                  {pkg.priceNote && (
                    <p className="mt-1.5 text-[0.7rem] text-[#1D4ED8]">
                      {pkg.priceNote}
                    </p>
                  )}

                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    {pkg.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-[#0A1128]/10 pt-3.5 text-xs text-[#0F172A]">
                    {pkg.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D4ED8]"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto space-y-2 pt-6">
                    <button
                      type="button"
                      onClick={() =>
                        onEnquirePackage(
                          pkg.title,
                          pkg.destination === 'Kenya' ? 'Kenya' : 'Both'
                        )
                      }
                      className="btn-royal w-full py-2.5 text-[0.68rem]"
                    >
                      Enquire Now
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (pkg.itineraryAnchor) {
                            document
                              .querySelector(pkg.itineraryAnchor)
                              ?.scrollIntoView({ behavior: 'smooth' });
                          } else {
                            setDetailPkg(pkg);
                          }
                        }}
                        className="btn-outline-dark px-2.5 py-2 text-[0.64rem]"
                      >
                        View Itinerary
                      </button>
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 border border-[#0A1128]/20 bg-[#F6F8FC] px-2.5 py-2 text-[0.64rem] font-semibold tracking-[0.12em] text-[#050814] uppercase transition hover:border-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* 4-Page Pagination Controls */}
        {usePagination && totalPages > 1 && (
          <div
            aria-label="Package pages"
            className="mt-12 flex flex-wrap items-center justify-center gap-2.5"
          >
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              aria-label="Previous packages page"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0A1128]/18 bg-white text-[#050814] transition hover:border-[#1D4ED8] hover:text-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            {Array.from({ length: totalPages }, (_, idx) => {
              const pNum = idx + 1;
              const active = pNum === page;
              return (
                <button
                  key={pNum}
                  type="button"
                  onClick={() => setPage(pNum)}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-[0.08em] uppercase transition cursor-pointer ${
                    active
                      ? 'bg-[#1D4ED8] text-white shadow-[0_6px_18px_rgba(29,78,216,0.3)]'
                      : 'border border-[#0A1128]/18 bg-white text-[#0A1128] hover:border-[#1D4ED8] hover:text-[#1D4ED8]'
                  }`}
                >
                  Page {pNum}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              aria-label="Next packages page"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0A1128]/18 bg-white text-[#050814] transition hover:border-[#1D4ED8] hover:text-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        <p className="mt-8 text-xs leading-relaxed text-[#64748B]">
          Note: Published Andaman prices are exclusive of GST and valid for 7 days
          from sharing the itinerary. Cruise timings, weather changes, airfare, and
          unverified package pricing are confirmed in writing before booking.
        </p>
      </div>

      {/* Package Details & Hotel Tiers Modal */}
      <AnimatePresence>
        {detailPkg && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${detailPkg.title} details`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetailPkg(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050814]/82 p-4 md:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-[#3B82F6]/35 bg-white p-6 text-[#050814] md:p-9"
            >
              <button
                type="button"
                onClick={() => setDetailPkg(null)}
                aria-label="Close package details"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center border border-[#0A1128]/20 text-[#050814] hover:border-[#1D4ED8] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="eyebrow-dark">
                {detailPkg.destination} · {detailPkg.duration}
              </p>
              <h3 className="mt-2 font-display text-3xl font-normal text-[#050814]">
                {detailPkg.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#64748B]">
                {detailPkg.route}
                {detailPkg.mealPlan ? ` · ${detailPkg.mealPlan}` : ''}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                {detailPkg.summary}
              </p>

              {detailPkg.tiers && detailPkg.tiers.length > 0 && (
                <div className="mt-6">
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#1D4ED8] uppercase">
                    Published Options &amp; Hotels
                  </p>
                  <div className="mt-3 space-y-3">
                    {detailPkg.tiers.map((t) => (
                      <div
                        key={t.label}
                        className="border border-[#0A1128]/12 bg-[#F6F8FC] p-4"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="text-sm font-semibold text-[#050814]">
                            {t.label}
                          </span>
                          <span className="font-mono-meta text-xs font-semibold text-[#1D4ED8]">
                            {t.price}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#475569]">{t.hotels}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {detailPkg.inclusions && (
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.14em] text-[#050814] uppercase">
                      Inclusions
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-[#475569]">
                      {detailPkg.inclusions.map((inc) => (
                        <li key={inc}>• {inc}</li>
                      ))}
                    </ul>
                  </div>
                  {detailPkg.exclusions && (
                    <div>
                      <p className="text-xs font-semibold tracking-[0.14em] text-[#050814] uppercase">
                        Exclusions
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs text-[#475569]">
                        {detailPkg.exclusions.map((exc) => (
                          <li key={exc}>• {exc}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {detailPkg.validity && (
                <p className="mt-5 text-[0.72rem] italic text-[#64748B]">
                  {detailPkg.validity}
                </p>
              )}

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    const t = detailPkg.title;
                    const d = detailPkg.destination === 'Kenya' ? 'Kenya' : 'Both';
                    setDetailPkg(null);
                    onEnquirePackage(t, d);
                  }}
                  className="btn-royal flex-1 py-3 text-[0.7rem]"
                >
                  Request Full PDF &amp; Quote
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Combass Holidays, please share the full brochure PDF and availability for ${detailPkg.title} (${detailPkg.duration}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-dark flex-1 py-3 text-[0.7rem]"
                >
                  WhatsApp Desk
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
