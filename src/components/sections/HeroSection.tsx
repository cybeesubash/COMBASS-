import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, MapPin, Pause, Play, ShieldCheck } from 'lucide-react';
import { BRAND } from '../../data/brand';
import { SERVICES_INTRO } from '../../data/services';

interface HeroSectionProps {
  onExploreDestinations: () => void;
  onPlanJourney: () => void;
  onOpenServices?: () => void;
}

const FEATURED_CARDS = [
  {
    title: 'Andaman Coastal Escape',
    price: '₹14,999',
    location: 'Port Blair & Havelock',
    duration: '3N / 4D',
    image: '/images/dest-andaman.webp',
    alt: 'Radhanagar Beach white sand and turquoise sea at Havelock Island',
    target: '#packages',
  },
  {
    title: 'Andaman — Three Island Escape',
    price: '₹16,499',
    location: 'Port Blair · Havelock · Neil',
    duration: '4N / 5D',
    image: '/images/dest-havelock.webp',
    alt: 'Turquoise lagoon shoreline at Havelock Island, Andaman',
    target: '#packages',
  },
  {
    title: 'The Masai Mara Escape',
    price: '₹98,899',
    location: 'Kenya · Masai Mara',
    duration: '3N / 4D',
    image: '/images/masai-mara-plains.webp',
    alt: 'Golden Masai Mara savannah at sunrise with acacia trees and open plains',
    target: '#grand-itinerary',
  },
] as const;

export function HeroSection({
  onExploreDestinations,
  onPlanJourney,
  onOpenServices,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [cardIdx, setCardIdx] = useState(0);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  useEffect(() => {
    if (prefersReduced) return;
    const t = window.setInterval(() => {
      setCardIdx((i) => (i + 1) % FEATURED_CARDS.length);
    }, 5200);
    return () => window.clearInterval(t);
  }, [prefersReduced]);

  const togglePlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setPaused(false);
    } else {
      vid.pause();
      setPaused(true);
    }
  };

  const featured = FEATURED_CARDS[cardIdx];

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Combass Holidays — Discover More. Travel Better."
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#050814] text-white"
    >
      {/* Full-bleed looping background video with subtle parallax */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY }}
        className="absolute inset-0 -top-[4%] h-[112%] w-full will-change-transform"
      >
        {!prefersReduced && !videoFailed ? (
          <video
            ref={videoRef}
            src="/videos/bg.mp4"
            poster="/images/hero-savannah.webp"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onError={() => setVideoFailed(true)}
            className="h-full w-full object-cover object-center"
            aria-hidden="true"
          />
        ) : (
          <img
            src="/images/hero-savannah.webp"
            alt="Golden savannah horizon with elephants and umbrella acacia trees in East Africa"
            loading="eager"
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
        )}

        {/* Balanced obsidian-navy + royal-blue scrim keeping video vivid and white copy razor sharp */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(108deg, rgba(5,8,20,0.82) 0%, rgba(10,17,40,0.46) 52%, rgba(5,8,20,0.28) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(5,8,20,0.68) 0%, rgba(5,8,20,0.08) 28%, rgba(5,8,20,0.18) 68%, rgba(5,8,20,0.88) 100%)',
          }}
        />
      </motion.div>

      {/* Fixed navbar breathing room */}
      <div className="relative z-10 h-20 md:h-24" aria-hidden="true" />

      {/* Center Split Row: Editorial copy (left) + Floating White Package Card (right) */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] gap-8 px-5 pt-4 pb-2 md:px-10 md:pt-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-14">
        {/* Left copy + Travelo-style pill buttons + verified trust strip */}
        <div className="lg:col-span-7">
          <h1 className="font-display text-[clamp(2.9rem,6.4vw,5.4rem)] leading-[0.95] font-light tracking-[-0.02em] text-white">
            <span className="block">Journeys to</span>
            <span className="block">Incredible Places</span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed font-light text-[#E2E8F0] sm:text-base md:text-[1.06rem]">
            {SERVICES_INTRO.heroPitch}
          </p>

          <div className="mt-7 h-px max-w-md bg-white/22" aria-hidden="true" />

          <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-5">
            {/* Signature white rounded-full pill button with circular royal-blue arrow */}
            <button
              type="button"
              onClick={onPlanJourney}
              className="group inline-flex items-center gap-3 rounded-full bg-white py-2 pr-2 pl-6 text-sm font-semibold text-[#050814] shadow-[0_14px_34px_rgba(5,8,20,0.35)] transition hover:bg-[#EFF6FF] cursor-pointer"
            >
              <span>Book a tour</span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1D4ED8] text-white transition-transform group-hover:scale-105 group-hover:bg-[#2563EB]">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={onExploreDestinations}
              className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-5 py-3 text-xs font-semibold tracking-[0.06em] text-white backdrop-blur-md transition hover:border-[#60A5FA] hover:bg-[#1D4ED8]/35 cursor-pointer"
            >
              Explore Packages
            </button>

            {onOpenServices && (
              <button
                type="button"
                onClick={onOpenServices}
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-[#93C5FD] uppercase underline decoration-[#60A5FA]/50 underline-offset-4 transition hover:text-white cursor-pointer"
              >
                Our Services
              </button>
            )}
          </div>

          {/* Honest verified trust pill (no fake traveler counts) */}
          <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-white/18 bg-[#050814]/45 px-4 py-2 backdrop-blur-md">
            <img
              src="/images/combass-emblem-dark.png"
              alt="Combass Holidays official emblem"
              className="h-7 w-7 shrink-0 object-contain"
            />
            <div className="leading-tight">
              <p className="flex items-center gap-1.5 text-[0.72rem] font-semibold text-white">
                <ShieldCheck className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                {BRAND.legalName}
              </p>
              <p className="font-mono-meta text-[0.64rem] text-[#CBD5E1]">
                GSTIN: {BRAND.gstin} · Nagercoil, India
              </p>
            </div>
          </div>
        </div>

        {/* Right: Floating White Rounded-3xl Featured Card (matching reference) */}
        <div className="flex justify-start lg:col-span-5 lg:justify-end">
          <div className="w-full max-w-[330px] rounded-[28px] bg-white p-3.5 text-[#050814] shadow-[0_28px_70px_rgba(5,8,20,0.52)]">
            <button
              type="button"
              onClick={() => {
                document
                  .querySelector(featured.target)
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group block w-full text-left cursor-pointer"
              aria-label={`View ${featured.title} package`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#EEF2FA]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={featured.image}
                    src={featured.image}
                    alt={featured.alt}
                    initial={prefersReduced ? false : { opacity: 0.4, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.45 }}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </AnimatePresence>
              </div>

              <div className="px-1.5 pt-3.5 pb-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-display text-2xl leading-tight font-medium text-[#050814]">
                    {featured.title}
                  </p>
                  <p className="shrink-0 font-mono-meta text-sm font-semibold text-[#1D4ED8]">
                    {featured.price}
                  </p>
                </div>

                <div className="mt-2 flex items-center justify-between gap-2 text-xs text-[#475569]">
                  <span className="inline-flex items-center gap-1 truncate">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                    <span className="truncate">{featured.location}</span>
                  </span>
                  <span className="shrink-0 font-mono-meta text-[0.68rem] font-medium text-[#050814]">
                    {featured.duration}
                  </span>
                </div>
              </div>
            </button>

            <div className="mt-2.5 flex items-center justify-center gap-1.5 pb-0.5">
              {FEATURED_CARDS.map((c, idx) => (
                <button
                  key={c.title}
                  type="button"
                  onClick={() => setCardIdx(idx)}
                  aria-label={`Show ${c.title}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === cardIdx ? 'w-6 bg-[#1D4ED8]' : 'w-1.5 bg-[#CBD5E1]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Edge-to-Edge Giant "COMBASS" Display Wordmark + Quiet Video Control */}
      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-4 pt-4 pb-3 md:px-10 md:pt-2 md:pb-5 lg:px-14">
        <div className="mb-2 flex items-center justify-between">
          {!prefersReduced && !videoFailed ? (
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={paused ? 'Play background video' : 'Pause background video'}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#050814]/55 px-3 py-1 text-[0.64rem] font-medium tracking-[0.14em] text-white/90 uppercase backdrop-blur-sm transition hover:border-[#60A5FA] hover:text-white cursor-pointer"
            >
              {paused ? (
                <>
                  <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                  Play Video
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3" aria-hidden="true" />
                  Pause Video
                </>
              )}
            </button>
          ) : (
            <span />
          )}
          <span className="hidden text-[0.68rem] font-medium tracking-[0.2em] text-[#93C5FD] uppercase sm:inline">
            {BRAND.tagline}
          </span>
        </div>

        <div className="flex items-start justify-center overflow-hidden">
          <span className="block w-full text-center font-sans text-[clamp(3.9rem,18.8vw,16.5rem)] leading-[0.8] font-bold tracking-[-0.04em] text-white select-none">
            COMBASS
          </span>
          <img
            src="/images/combass-emblem-dark.png"
            alt=""
            aria-hidden="true"
            className="mt-1 -ml-2 hidden h-[clamp(2rem,5vw,4.5rem)] w-[clamp(2rem,5vw,4.5rem)] shrink-0 object-contain opacity-95 sm:block md:mt-2"
          />
        </div>
      </div>
    </section>
  );
}
