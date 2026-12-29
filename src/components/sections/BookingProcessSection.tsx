import { Compass, CalendarCheck, Map, Sparkles } from 'lucide-react';
import { Reveal } from '../ui/Reveal';

const STEPS = [
  {
    num: '01',
    title: 'Explore Destinations',
    body: 'Discover curated domestic islands, Himalayan valleys, African safaris, and global holiday inspiration.',
    icon: Compass,
  },
  {
    num: '02',
    title: 'Choose Your Journey',
    body: 'Compare verified durations, hotel tiers, and highlights — or request a custom itinerary built around your dates.',
    icon: Map,
  },
  {
    num: '03',
    title: 'Plan & Confirm',
    body: 'Connect with our travel desk via WhatsApp or email to review availability, pricing, and inclusions before confirming.',
    icon: CalendarCheck,
  },
  {
    num: '04',
    title: 'Travel Effortlessly',
    body: 'Enjoy your journey with planned hotel stays, transfers, ferries, sightseeing, and on-call trip assistance.',
    icon: Sparkles,
  },
] as const;

export function BookingProcessSection() {
  return (
    <section
      id="process"
      className="section-ice relative py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow-dark">How It Works</p>
            <h2 className="mt-3 font-display text-[clamp(2.35rem,4.6vw,3.9rem)] leading-[1.03] font-light text-[#050814]">
              Your Journey, Beautifully Planned
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-[0.96rem] leading-relaxed text-[#475569]">
              A straightforward four-step path from first inspiration to departure
              day, backed by direct communication with our Nagercoil travel team.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <Reveal
                key={step.num}
                delay={idx * 0.08}
                className="group flex flex-col border border-[#0A1128]/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/45 hover:shadow-[0_18px_40px_rgba(29,78,216,0.08)]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-meta text-xs font-medium tracking-[0.18em] text-[#1D4ED8]">
                    {step.num}
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center bg-[#EEF2FA] text-[#1D4ED8] transition-colors group-hover:bg-[#1D4ED8] group-hover:text-white">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-normal text-[#050814]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  {step.body}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
