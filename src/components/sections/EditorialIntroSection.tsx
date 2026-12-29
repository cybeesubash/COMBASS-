import { AREA_METRICS } from '../../data/comparison';
import { Reveal } from '../ui/Reveal';
import { SafariImage } from '../ui/SafariImage';

export function EditorialIntroSection() {
  return (
    <section
      id="introduction"
      className="section-ivory relative py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow-dark">01 — Editorial Introduction</p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.35rem)] leading-[1.02] font-light tracking-[-0.015em] text-[#050814]">
              Where Should You Experience Africa?
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5">
            <p className="text-base leading-[1.78] text-[#475569] md:text-[1.03rem]">
              Africa is home to some of the most spectacular wildlife destinations
              on Earth. Two names dominate conversations among discerning safari
              travellers: Kenya’s Masai Mara and Tanzania’s Serengeti. Both are
              internationally recognised for extraordinary wildlife, iconic
              landscapes, and the Great Wildebeest Migration.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 border-t border-[#0F1D44]/14 pt-16 lg:grid-cols-2 lg:gap-14">
          {/* Kenya card */}
          <Reveal className="group flex flex-col">
            <div className="relative overflow-hidden">
              <SafariImage
                src={AREA_METRICS.kenya.image}
                alt={AREA_METRICS.kenya.alt}
                aspect="4/3"
                imgClassName="group-hover:scale-[1.04]"
              />
              <span className="absolute top-5 left-5 bg-[#050814]/85 px-3.5 py-1.5 font-mono-meta text-[0.66rem] tracking-[0.2em] text-[#93C5FD] uppercase">
                Kenya · {AREA_METRICS.kenya.designation}
              </span>
            </div>
            <div className="mt-6 flex items-baseline justify-between border-b border-[#0F1D44]/15 pb-4">
              <h3 className="font-display text-3xl font-normal text-[#050814] md:text-4xl">
                Masai Mara
              </h3>
              <span className="font-mono-meta text-xs tracking-[0.16em] text-[#1D4ED8]">
                1,510 SQ. KM
              </span>
            </div>
            <p className="mt-4 max-w-xl text-[0.96rem] leading-relaxed text-[#475569]">
              Celebrated for open golden grasslands, curving river systems, and
              manageable game drives. Its compact geography helps travellers with
              shorter holidays experience classic East African savannah wildlife
              without spending days traversing vast distances.
            </p>
          </Reveal>

          {/* Tanzania card */}
          <Reveal delay={0.14} className="group flex flex-col lg:mt-16">
            <div className="relative overflow-hidden">
              <SafariImage
                src={AREA_METRICS.tanzania.image}
                alt={AREA_METRICS.tanzania.alt}
                aspect="4/3"
                imgClassName="group-hover:scale-[1.04]"
              />
              <span className="absolute top-5 left-5 bg-[#050814]/85 px-3.5 py-1.5 font-mono-meta text-[0.66rem] tracking-[0.2em] text-[#93C5FD] uppercase">
                Tanzania · {AREA_METRICS.tanzania.designation}
              </span>
            </div>
            <div className="mt-6 flex items-baseline justify-between border-b border-[#0F1D44]/15 pb-4">
              <h3 className="font-display text-3xl font-normal text-[#050814] md:text-4xl">
                Serengeti
              </h3>
              <span className="font-mono-meta text-xs tracking-[0.16em] text-[#1D4ED8]">
                14,763 SQ. KM
              </span>
            </div>
            <p className="mt-4 max-w-xl text-[0.96rem] leading-relaxed text-[#475569]">
              An immense wilderness of sweeping grasslands, ancient granite kopjes,
              and acacia woodlands. Ideal for travellers who wish to immerse
              themselves in vast horizons, multi-region ecosystems, and the
              southern Serengeti calving season.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.18} className="mt-16 border-l-2 border-[#2563EB] pl-6 md:pl-8">
          <p className="max-w-3xl font-display text-2xl leading-[1.35] font-normal italic text-[#0F1D44] md:text-[1.75rem]">
            “Choosing between Masai Mara and Serengeti requires looking beyond
            wildlife alone: geographical size, accessibility, safari duration,
            accommodation, park fees, migration seasons, and overall travel
            logistics all matter.”
          </p>
        </Reveal>
      </div>
    </section>
  );
}
