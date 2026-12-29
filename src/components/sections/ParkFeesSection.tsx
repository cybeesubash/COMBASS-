import { motion, useReducedMotion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import { PARK_FEES } from '../../data/comparison';
import { Reveal } from '../ui/Reveal';

export function ParkFeesSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="park-fees"
      className="section-ivory relative py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow-dark">06 — Park Entry Fee Reference</p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.35rem)] leading-[1.02] font-light text-[#050814]">
              Understand the Safari Costs
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-5">
            <p className="text-[0.96rem] leading-relaxed text-[#475569]">
              Park entry tariffs are an important planning reference, though they
              represent only one portion of a complete holiday budget. Always
              compare full itineraries rather than individual gate fees alone.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {/* Kenya Card */}
          <Reveal className="flex flex-col justify-between border border-[#0F1D44]/18 bg-[#FFFFFF] p-7 md:p-10">
            <div>
              <div className="flex items-center justify-between border-b border-[#0F1D44]/12 pb-5">
                <div>
                  <p className="eyebrow-dark">Kenya · Published 2026 Reference</p>
                  <h3 className="mt-1 font-display text-3xl font-normal text-[#050814] md:text-4xl">
                    Masai Mara Entry Fees
                  </h3>
                </div>
                <span className="font-mono-meta text-xs tracking-[0.16em] text-[#1D4ED8]">
                  USD
                </span>
              </div>

              <div className="mt-8 space-y-7">
                {PARK_FEES.kenya.map((tier, idx) => {
                  const pct = (tier.amount / 200) * 100;
                  return (
                    <div key={tier.season}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm font-medium text-[#050814]">
                          {tier.season}
                        </span>
                        <div className="text-right">
                          <span className="font-display text-4xl font-normal text-[#0F1D44]">
                            {tier.display}
                          </span>
                          <span className="ml-2 font-mono-meta text-[0.66rem] text-[#475569]">
                            / adult / day
                          </span>
                        </div>
                      </div>
                      <div className="mt-3 h-2.5 w-full overflow-hidden bg-[#EEF2FA]">
                        <motion.div
                          initial={prefersReduced ? { width: `${pct}%` } : { width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true, amount: 0.5 }}
                          transition={{
                            duration: 0.9,
                            delay: idx * 0.14,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`h-full ${
                            idx === 0 ? 'bg-[#0F1D44]' : 'bg-[#2563EB]'
                          }`}
                        />
                      </div>
                      <p className="mt-2 text-xs text-[#475569]">{tier.note}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="mt-8 border-t border-[#0F1D44]/12 pt-5 text-xs leading-relaxed text-[#475569]">
              Seasonal tariff structure applies to non-resident adults entering
              Masai Mara National Reserve. High-season July–December fees reflect
              the Great Migration period.
            </p>
          </Reveal>

          {/* Tanzania Card */}
          <Reveal delay={0.14} className="flex flex-col justify-between border border-[#0F1D44]/18 bg-[#050814] p-7 text-[#FFFFFF] md:p-10">
            <div>
              <div className="flex items-center justify-between border-b border-[#93C5FD]/18 pb-5">
                <div>
                  <p className="eyebrow-light">Tanzania · 2026–27 High-Season</p>
                  <h3 className="mt-1 font-display text-3xl font-normal text-[#FFFFFF] md:text-4xl">
                    Serengeti Entry Tariff
                  </h3>
                </div>
                <span className="font-mono-meta text-xs tracking-[0.16em] text-[#2563EB]">
                  TZS
                </span>
              </div>

              <div className="mt-8 space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#93C5FD]/15 pb-5">
                  <span className="text-sm text-[#CBD5E1]">
                    Base tariff (before 18% VAT)
                  </span>
                  <span className="font-display text-3xl font-normal text-[#FFFFFF] md:text-4xl">
                    {PARK_FEES.tanzania.beforeVatDisplay}
                  </span>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#93C5FD]/15 pb-5">
                  <span className="text-sm text-[#CBD5E1]">
                    Applicable value-added tax
                  </span>
                  <span className="font-mono-meta text-sm text-[#2563EB]">
                    + {PARK_FEES.tanzania.vatRate}
                  </span>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-medium text-[#93C5FD]">
                    Total (including 18% VAT)
                  </span>
                  <span className="font-display text-4xl font-normal text-[#2563EB] md:text-[2.6rem]">
                    {PARK_FEES.tanzania.includingVatDisplay}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-[#93C5FD]/18 pt-5 text-xs leading-relaxed text-[#CBD5E1]">
              <p>{PARK_FEES.tanzania.note}</p>
              <p className="mt-2">
                Note: Tariffs are displayed in their official published currencies
                (USD for Kenya, TZS for Tanzania) without applying unverified live
                exchange rates.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Cost breakdown strip */}
        <Reveal delay={0.18} className="mt-8 border border-[#0F1D44]/14 bg-[#EEF2FA] p-6 md:p-8">
          <p className="eyebrow-dark">What Shapes a Complete Safari Package Price</p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              'Park & Concession Fees',
              'Accommodation Tier',
              'Transport & Road / Air Transfers',
              'Vehicle Sharing & Guide Charges',
              'International Flights & Taxes',
            ].map((item, i) => (
              <div key={item} className="border-t border-[#0F1D44]/20 pt-3">
                <span className="font-mono-meta text-[0.64rem] text-[#1D4ED8]">
                  0{i + 1}
                </span>
                <p className="mt-1 text-sm font-medium text-[#050814]">{item}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-3 border-t border-[#0F1D44]/14 pt-5">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]"
              aria-hidden="true"
            />
            <p className="text-xs leading-relaxed text-[#475569]">
              {PARK_FEES.disclaimer}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
