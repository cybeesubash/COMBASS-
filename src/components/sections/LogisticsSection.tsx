import { Car, Plane, MapPin } from 'lucide-react';
import { LOGISTICS_DATA, LOGISTICS_DISCLAIMER } from '../../data/logistics';
import { Reveal } from '../ui/Reveal';
import { SafariImage } from '../ui/SafariImage';

export function LogisticsSection() {
  return (
    <section
      id="logistics"
      className="section-sand relative py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow-dark">07 — Accessibility &amp; Travel Logistics</p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.35rem)] leading-[1.02] font-light text-[#050814]">
              Your Journey Into Africa
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-5">
            <p className="text-[0.96rem] leading-relaxed text-[#475569]">
              From international gateways to domestic airstrips and road corridors,
              understanding access options helps shape a seamless, unhurried
              African itinerary from India.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          {LOGISTICS_DATA.map((item, idx) => (
            <Reveal
              key={item.country}
              delay={idx * 0.12}
              className="flex flex-col border border-[#0F1D44]/15 bg-[#FFFFFF]"
            >
              <SafariImage src={item.image} alt={item.alt} aspect="16/9" />

              <div className="flex flex-1 flex-col p-7 md:p-9">
                <p className="eyebrow-dark">{item.country}</p>
                <h3 className="mt-2 font-display text-3xl font-normal text-[#050814] md:text-[2.15rem]">
                  {item.title}
                </h3>

                {/* Gateways */}
                <div className="mt-7 border-t border-[#0F1D44]/12 pt-5">
                  <p className="flex items-center gap-2 font-mono-meta text-[0.66rem] tracking-[0.18em] text-[#1D4ED8] uppercase">
                    <MapPin className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                    Primary Gateways
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm font-medium text-[#050814]">
                    {item.gateways.map((gw) => (
                      <li key={gw}>{gw}</li>
                    ))}
                  </ul>
                  {item.circuitNote && (
                    <p className="mt-2 text-xs text-[#475569]">{item.circuitNote}</p>
                  )}
                </div>

                {/* Common India Routes (Kenya) */}
                {item.indiaRoutes && (
                  <div className="mt-6 border-t border-[#0F1D44]/12 pt-5">
                    <p className="flex items-center gap-2 font-mono-meta text-[0.66rem] tracking-[0.18em] text-[#1D4ED8] uppercase">
                      <Plane className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                      Common India Routing Options (Subject to Schedules)
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.indiaRoutes.map((route) => (
                        <span
                          key={route}
                          className="border border-[#0F1D44]/20 bg-[#FFFFFF] px-3 py-1.5 font-mono-meta text-[0.68rem] text-[#0F1D44]"
                        >
                          {route}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Transfers */}
                <div className="mt-6 space-y-4 border-t border-[#0F1D44]/12 pt-5">
                  {item.transfers.map((tr) => (
                    <div key={tr.mode} className="flex items-start gap-3">
                      {tr.mode.toLowerCase().includes('flight') ? (
                        <Plane
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0F1D44]"
                          aria-hidden="true"
                        />
                      ) : (
                        <Car
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0F1D44]"
                          aria-hidden="true"
                        />
                      )}
                      <div>
                        <p className="text-sm font-semibold text-[#050814]">
                          {tr.mode}
                        </p>
                        <p className="mt-0.5 text-sm leading-relaxed text-[#475569]">
                          {tr.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-auto border-t border-[#0F1D44]/12 pt-5 text-sm italic text-[#0F1D44]">
                  {item.takeaway}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-xs leading-relaxed text-[#475569]">
          {LOGISTICS_DISCLAIMER}
        </p>
      </div>
    </section>
  );
}
