import { ArrowUpRight, MessageSquareQuote } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { SafariImage } from '../ui/SafariImage';

const STORIES = [
  {
    id: 'story-andaman',
    category: 'Island Escape',
    title: 'Chasing turquoise tides in the Andaman Islands',
    intro:
      'Port Blair’s heritage, Radhanagar’s white sand, and the calm coral reefs of Neil Island.',
    image: '/images/dest-andaman.webp',
    alt: 'White sand shoreline and emerald sea at Radhanagar Beach, Andaman',
    href: '#packages',
  },
  {
    id: 'story-kashmir',
    category: 'Mountain & Valley',
    title: 'A quiet journey through Dal Lake & Gulmarg',
    intro:
      'Snow-dusted slopes, pine rivers in Pahalgam, and serene mornings beside Srinagar’s waters.',
    image: '/images/dest-gulmarg.webp',
    alt: 'Snow-covered mountain slopes and gondola at Gulmarg, Kashmir',
    href: '#packages',
  },
  {
    id: 'story-kenya',
    category: 'Wildlife Research',
    title: 'Inside Kenya’s Masai Mara & Great Migration',
    intro:
      'Why compact savannah geography and July–October river windows stand out for first-time safaris.',
    image: '/images/masai-mara-plains.webp',
    alt: 'Golden Masai Mara plains with acacia trees at sunrise',
    href: '#comparison',
  },
  {
    id: 'story-international',
    category: 'Global Horizons',
    title: 'Bespoke coastlines, cities & alpine valleys',
    intro:
      'Curated Dubai, Switzerland, and Bali escapes — availability and quotes confirmed directly on enquiry.',
    image: '/images/dest-switzerland.webp',
    alt: 'Scenic alpine cliffs and valley trail in Lauterbrunnen, Switzerland',
    href: '#destinations',
  },
] as const;

export function StoriesAndTestimonialsSection() {
  return (
    <>
      <section
        id="stories"
        className="relative overflow-hidden bg-gradient-to-b from-[#EEF2FA] via-white to-white py-24 md:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow-dark">Travel Journal</p>
              <h2 className="mt-3 font-display text-[clamp(2.55rem,5vw,4.35rem)] leading-[1.02] font-light text-[#050814]">
                Moments that travel with you
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <p className="text-[0.95rem] leading-relaxed text-[#475569]">
                Editorial introductions to the regions and journeys curated by
                Combass Holidays. No fabricated guest accounts — pure destination
                insight.
              </p>
            </Reveal>
          </div>

          {/* Staggered alternating offset grid matching the editorial magazine rhythm */}
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:items-start">
            {STORIES.map((story, idx) => (
              <Reveal
                key={story.id}
                delay={idx * 0.08}
                className={`group flex flex-col ${idx % 2 === 1 ? 'lg:mt-16' : ''}`}
              >
                <div className="overflow-hidden shadow-[0_18px_42px_rgba(10,17,40,0.08)]">
                  <SafariImage
                    src={story.image}
                    alt={story.alt}
                    aspect={idx % 2 === 0 ? '4/5' : '4/3'}
                    imgClassName="group-hover:scale-[1.05]"
                  />
                </div>
                <p className="mt-5 text-[0.68rem] font-semibold tracking-[0.16em] text-[#475569] uppercase">
                  {story.category}
                </p>
                <h3 className="mt-2 font-display text-2xl leading-snug font-normal text-[#050814] md:text-[1.72rem]">
                  {story.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  {story.intro}
                </p>
                <div className="mt-5">
                  <a
                    href={story.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .querySelector(story.href)
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] underline decoration-transparent underline-offset-4 transition hover:decoration-[#1D4ED8]"
                  >
                    Read more
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Honest Verified Testimonials Placeholder Section (zero fake reviews!) */}
      <section
        aria-label="Travel experiences shared"
        className="section-ice relative py-20 md:py-24"
      >
        <div className="mx-auto max-w-[1040px] px-5 text-center md:px-10">
          <Reveal className="border border-[#0A1128]/12 bg-white px-7 py-14 md:px-14">
            <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EEF2FA] text-[#1D4ED8]">
              <MessageSquareQuote className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="eyebrow-dark mt-5">Verified Guest Reviews</p>
            <h2 className="mt-3 font-display text-3xl font-light text-[#050814] md:text-4xl">
              Travel Experiences, Shared
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#475569]">
              We publish only genuine, verified traveller reviews approved by our
              guests. Approved feedback cards can be added directly here as new
              journeys conclude — zero synthetic names or placeholder ratings.
            </p>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector('#contact')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-outline-dark mt-7 rounded-full"
            >
              Share Your Enquiry or Review
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
