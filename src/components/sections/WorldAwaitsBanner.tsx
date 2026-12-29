import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export function WorldAwaitsBanner() {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const floatUp = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const floatDown = useTransform(scrollYProgress, [0, 1], [-28, 28]);

  return (
    <section
      ref={ref}
      aria-label="World Awaits showcase banner"
      className="relative flex min-h-[78vh] w-full flex-col items-center justify-center overflow-hidden bg-[#050814] py-24 text-white md:min-h-[86vh]"
    >
      {/* Full-bleed scenic coastal backdrop */}
      <img
        src="/images/dest-andaman.webp"
        alt="Crystal emerald sea meeting sunlit shoreline at Radhanagar Beach, Andaman"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(5,8,20,0.45) 0%, rgba(5,8,20,0.28) 45%, rgba(5,8,20,0.72) 100%)',
        }}
      />

      {/* Massive "World Awaits" serif centerpiece with Royal Blue block behind "Awaits" */}
      <div className="relative z-10 flex w-full max-w-[1440px] flex-col items-center px-5">
        <div className="relative flex w-full items-center justify-center py-12 md:py-20">
          <div className="flex flex-wrap items-center justify-center gap-x-4 md:flex-nowrap md:gap-x-6">
            <span className="font-display text-[clamp(4.4rem,13vw,12.5rem)] leading-[0.86] font-light tracking-[-0.03em] text-white/95 drop-shadow-[0_12px_40px_rgba(5,8,20,0.45)]">
              World
            </span>
            <span className="relative inline-block bg-[#1D4ED8]/88 px-4 py-1 md:px-7 md:py-2">
              <span className="font-display text-[clamp(4.4rem,13vw,12.5rem)] leading-[0.86] font-light tracking-[-0.03em] text-white/95">
                Awaits
              </span>
            </span>
          </div>

          {/* 3 Floating white-framed destination cutout cards */}
          <motion.div
            style={prefersReduced ? undefined : { y: floatUp }}
            className="absolute -top-4 left-[33%] hidden h-36 w-28 overflow-hidden border-[5px] border-white shadow-[0_24px_60px_rgba(5,8,20,0.45)] md:block lg:h-44 lg:w-32"
          >
            <img
              src="/images/dest-havelock.webp"
              alt="Havelock Island turquoise cove"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </motion.div>

          <motion.div
            style={prefersReduced ? undefined : { y: floatDown }}
            className="absolute top-[16%] right-[12%] hidden h-32 w-48 overflow-hidden border-[5px] border-white shadow-[0_24px_60px_rgba(5,8,20,0.45)] lg:block xl:h-40 xl:w-56"
          >
            <img
              src="/images/dest-andaman-2.webp"
              alt="Coral reef waters near Neil Island"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </motion.div>

          <motion.div
            style={prefersReduced ? undefined : { y: floatUp }}
            className="absolute -bottom-8 left-[10%] hidden h-28 w-44 overflow-hidden border-[5px] border-white shadow-[0_24px_60px_rgba(5,8,20,0.45)] md:block lg:h-36 lg:w-52"
          >
            <img
              src="/images/dest-amboseli.webp"
              alt="African elephant herd crossing Amboseli beneath Mount Kilimanjaro"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>

        <p className="mt-10 max-w-xl text-center font-display text-2xl leading-snug font-light text-white drop-shadow md:mt-16 md:text-3xl">
          Discover handpicked destinations and begin your next unforgettable
          journey with Combass Holidays.
        </p>
      </div>
    </section>
  );
}
