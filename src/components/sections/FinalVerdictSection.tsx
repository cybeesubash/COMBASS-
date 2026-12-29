import { FINAL_COMPARISON_MATRIX, type AdvantageKey } from '../../data/comparison';
import { Reveal } from '../ui/Reveal';

const KEY_PILL_STYLE: Record<AdvantageKey, string> = {
  kenya: 'bg-[#0F1D44] text-[#FFFFFF]',
  tanzania: 'bg-[#1D4ED8] text-[#FFFFFF]',
  both: 'bg-[#EEF2FA] text-[#0F1D44] border border-[#0F1D44]/20',
  depends: 'bg-[#FFFFFF] text-[#475569] border border-[#0F1D44]/20',
};

export function FinalVerdictSection() {
  return (
    <section
      id="verdict"
      className="section-ivory relative py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow-dark">12 — Balanced Editorial Verdict</p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.35rem)] leading-[1.02] font-light text-[#050814]">
              Why We Recommend Kenya
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-5">
            <p className="text-[0.96rem] leading-relaxed text-[#475569]">
              Both destinations are extraordinary, and Tanzania deserves its
              reputation as one of Africa’s finest wildlife sanctuaries. For many
              first-time safari travellers, however, Kenya offers a remarkably
              compelling overall balance.
            </p>
          </Reveal>
        </div>

        {/* Two balanced columns */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <Reveal className="border-t-2 border-[#0F1D44] bg-[#FFFFFF] p-8 md:p-10 lg:col-span-7">
            <p className="eyebrow-dark">Case for Kenya — Masai Mara &amp; Beyond</p>
            <ul className="mt-7 space-y-5">
              {[
                {
                  title: 'Compact safari geography',
                  body: 'Masai Mara covers approx. 1,510 sq. km compared with Serengeti’s 14,763 sq. km — supporting shorter, manageable game-drive itineraries.',
                },
                {
                  title: 'Exceptional wildlife opportunities',
                  body: 'Open golden grasslands create rewarding visibility for lions, cheetahs, elephants, leopards, buffalo, and plains wildlife.',
                },
                {
                  title: 'Iconic Mara River migration experience',
                  body: 'Typically between July and October, herds enter the Mara ecosystem, creating opportunities to observe dramatic river crossings.',
                },
                {
                  title: 'Multi-destination Kenyan circuit',
                  body: 'Combine Nairobi, Masai Mara, Lake Nakuru, and Amboseli in one well-paced holiday balancing wildlife, culture, and scenery.',
                },
                {
                  title: 'Strong choice for first-time safari travellers',
                  body: 'Well suited for travellers who want a classic African introduction without needing an extended expedition.',
                },
              ].map((pt, i) => (
                <li
                  key={pt.title}
                  className="grid grid-cols-[32px_1fr] gap-4 border-b border-[#0F1D44]/10 pb-5 last:border-b-0 last:pb-0"
                >
                  <span className="font-mono-meta text-xs text-[#2563EB]">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-normal text-[#050814]">
                      {pt.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                      {pt.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.14} className="flex flex-col justify-between border-t-2 border-[#1D4ED8] bg-[#EEF2FA] p-8 md:p-10 lg:col-span-5">
            <div>
              <p className="eyebrow-dark">Tanzania’s Enduring Strengths</p>
              <h3 className="mt-3 font-display text-3xl font-normal text-[#050814]">
                Where Serengeti Shines
              </h3>
              <ul className="mt-7 space-y-5">
                {[
                  {
                    title: 'Vast wilderness',
                    body: 'Ideal for travellers drawn to immense horizons, granite kopjes, woodlands, and deeper extended exploration.',
                  },
                  {
                    title: 'Southern Serengeti calving season',
                    body: 'Particularly around February, the southern plains host the celebrated calving season with vivid predator-prey dynamics.',
                  },
                  {
                    title: 'Extensive wildlife exploration',
                    body: 'Supports longer northern-circuit expeditions linking diverse habitats across an expansive ecosystem.',
                  },
                ].map((pt) => (
                  <li
                    key={pt.title}
                    className="border-b border-[#0F1D44]/12 pb-5 last:border-b-0"
                  >
                    <h4 className="font-display text-2xl font-normal text-[#050814]">
                      {pt.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                      {pt.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <blockquote className="mt-8 border-l-2 border-[#2563EB] pl-5 font-display text-xl italic leading-relaxed text-[#0F1D44]">
              “You don’t necessarily need an extended expedition to experience the
              magic of Africa. Sometimes, the right destination and a well-planned
              safari are all you need.”
            </blockquote>
          </Reveal>
        </div>

        {/* Final 11-Row Summary Table */}
        <Reveal delay={0.18} className="mt-16">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <p className="eyebrow-dark">At-a-Glance Final Comparison</p>
            <p className="text-xs text-[#475569]">
              Neither destination is universally cheaper or objectively better —
              context guides the right fit.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FINAL_COMPARISON_MATRIX.map((row) => (
              <div
                key={row.category}
                className="flex items-center justify-between gap-4 border border-[#0F1D44]/14 bg-[#FFFFFF] px-5 py-4"
              >
                <span className="text-sm font-medium text-[#050814]">
                  {row.category}
                </span>
                <span
                  className={`shrink-0 px-2.5 py-1 text-center font-mono-meta text-[0.6rem] tracking-[0.1em] uppercase ${
                    KEY_PILL_STYLE[row.key]
                  }`}
                >
                  {row.outcome}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
