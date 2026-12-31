import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';

interface DeckCard {
  id: string;
  title: string;
  subtitle: string;
  video: string;
  poster?: string;
  target: string;
}

/**
 * 100% live video showcase deck — every card autoplays at 2x speed and advances automatically.
 * Note: reel-turkey.mp4 displays Vietnam flag tower; reel-vietnam.mp4 displays "TURKEY".
 * world-1..3.mp4 are verified Rome, Monaco, and Alicante portrait travel reels.
 */
const DECK_CARDS: readonly DeckCard[] = [
  {
    id: 'deck-rome',
    title: 'Rome',
    subtitle: 'Italy · Confirm Availability',
    video: '/videos/world-1.mp4',
    target: '#contact',
  },
  {
    id: 'deck-monaco',
    title: 'Monaco',
    subtitle: 'Luxury Escape · Confirm Availability',
    video: '/videos/world-2.mp4',
    target: '#contact',
  },
  {
    id: 'deck-alicante',
    title: 'Alicante',
    subtitle: 'Spain · Confirm Availability',
    video: '/videos/world-3.mp4',
    target: '#contact',
  },
  {
    id: 'deck-kenya',
    title: 'Kenya — Masai Mara',
    subtitle: '5 Safari Outlines · 4N–8N',
    video: '/videos/reel-kenya.mp4',
    poster: '/images/masai-mara-plains.webp',
    target: '#comparison',
  },
  {
    id: 'deck-dubai',
    title: 'Dubai',
    subtitle: 'Middle East · Confirm Availability',
    video: '/videos/reel-dubai.mp4',
    poster: '/images/dest-dubai.webp',
    target: '#contact',
  },
  {
    id: 'deck-vietnam',
    title: 'Vietnam',
    subtitle: 'Asia · Confirm Availability',
    video: '/videos/reel-turkey.mp4',
    target: '#contact',
  },
  {
    id: 'deck-paris',
    title: 'Paris',
    subtitle: 'France · Confirm Availability',
    video: '/videos/reel-paris.mp4',
    target: '#contact',
  },
  {
    id: 'deck-turkey',
    title: 'Turkey',
    subtitle: 'Heritage · Confirm Availability',
    video: '/videos/reel-vietnam.mp4',
    target: '#contact',
  },
] as const;

const PLAYBACK_SPEED = 2;
const AUTO_ADVANCE_MS = 2800;

interface FastVideoProps {
  src: string;
  poster?: string;
  shouldPlay: boolean;
}

function FastVideo({ src, poster, shouldPlay }: FastVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true;
    el.defaultPlaybackRate = PLAYBACK_SPEED;
    el.playbackRate = PLAYBACK_SPEED;

    if (shouldPlay) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [shouldPlay]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      autoPlay={shouldPlay}
      loop
      muted
      playsInline
      preload={shouldPlay ? 'auto' : 'metadata'}
      onLoadedMetadata={(e) => {
        e.currentTarget.muted = true;
        e.currentTarget.defaultPlaybackRate = PLAYBACK_SPEED;
        e.currentTarget.playbackRate = PLAYBACK_SPEED;
        if (shouldPlay) e.currentTarget.play().catch(() => {});
      }}
      onPlay={(e) => {
        e.currentTarget.playbackRate = PLAYBACK_SPEED;
      }}
      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
  );
}

function circularOffset(index: number, active: number, length: number): number {
  let delta = index - active;
  if (delta > length / 2) delta -= length;
  if (delta < -length / 2) delta += length;
  return delta;
}

interface TiltedCarouselSectionProps {
  onSelectTarget: (hash: string) => void;
}

export function TiltedCarouselSection({
  onSelectTarget,
}: TiltedCarouselSectionProps) {
  const [active, setActive] = useState(0); // start on Rome / Monaco / Alicante fan
  const [autoPlaying, setAutoPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const prefersReduced = useReducedMotion();

  const isAutoRunning = autoPlaying && !hovered && !prefersReduced && inView;

  useEffect(() => {
    const section = document.getElementById('showcase-deck');
    if (!section || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isAutoRunning) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % DECK_CARDS.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [isAutoRunning]);

  const step = (dir: number) =>
    setActive((i) => (i + dir + DECK_CARDS.length) % DECK_CARDS.length);

  return (
    <section
      id="showcase-deck"
      aria-label="Combass World live destination video showcase"
      className="relative overflow-hidden bg-[#050814] pt-24 pb-20 text-white md:pt-32 md:pb-24"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Massive display word behind top edge of tilted cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden text-center"
      >
        <p className="font-sans text-[clamp(3.8rem,13vw,12rem)] leading-[0.8] font-bold tracking-[-0.04em] text-white/95">
          Combass World
        </p>
      </div>

      {/* Persistent mounted 2x live video cards — zero flicker during smooth rotation */}
      <div className="relative mx-auto -mt-6 flex h-[400px] max-w-[1440px] items-center justify-center overflow-hidden px-4 sm:h-[450px] md:-mt-12 md:h-[520px]">
        {DECK_CARDS.map((card, cardIdx) => {
          const offset = circularOffset(cardIdx, active, DECK_CARDS.length);
          const abs = Math.abs(offset);
          const isCenter = offset === 0;
          const isVisible = abs <= 2;

          const clamped = Math.max(-3, Math.min(3, offset));
          const xShift = clamped * 245;
          const rotateDeg = clamped * 6.5;
          const scale = isCenter ? 1 : abs === 1 ? 0.88 : abs === 2 ? 0.76 : 0.65;
          const opacity = isCenter ? 1 : abs === 1 ? 0.85 : abs === 2 ? 0.42 : 0;
          // Play center + immediate neighbors smoothly at 2x
          const playThisVideo = abs <= 1 && inView && !prefersReduced;

          return (
            <motion.button
              key={card.id}
              type="button"
              onClick={() =>
                isCenter ? onSelectTarget(card.target) : setActive(cardIdx)
              }
              animate={{
                x: xShift,
                y: Math.min(abs, 3) * 16,
                rotate: rotateDeg,
                scale,
                opacity,
              }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{
                zIndex: isVisible ? 10 - abs : 1,
                pointerEvents: isVisible ? 'auto' : 'none',
              }}
              tabIndex={isVisible ? 0 : -1}
              aria-hidden={!isVisible}
              className={`group absolute aspect-[3/4] w-[260px] overflow-hidden rounded-3xl bg-[#0A1128] text-left shadow-[0_28px_70px_rgba(0,0,0,0.6)] cursor-pointer sm:w-[295px] md:w-[330px] ${
                isCenter
                  ? 'border-2 border-[#3B82F6]/85 shadow-[0_28px_80px_rgba(29,78,216,0.45)]'
                  : 'border border-white/16'
              }`}
              aria-label={isCenter ? `Enquire about ${card.title}` : `Focus ${card.title}`}
            >
              <FastVideo
                src={card.video}
                poster={card.poster}
                shouldPlay={playThisVideo}
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050814]/90 via-[#050814]/12 to-transparent" />

              <span className="pointer-events-none absolute top-4 right-4 rounded-full border border-white/25 bg-[#050814]/65 px-2.5 py-1 font-mono-meta text-[0.6rem] font-semibold tracking-[0.1em] text-[#93C5FD] uppercase backdrop-blur-sm">
                2x Live
              </span>

              <div className="pointer-events-none absolute right-5 bottom-5 left-5">
                <p className="text-[0.66rem] font-semibold tracking-[0.16em] text-[#93C5FD] uppercase">
                  {card.subtitle}
                </p>
                <p className="mt-1 flex items-center justify-between font-display text-2xl font-normal text-white md:text-[1.85rem]">
                  <span>{card.title}</span>
                  {isCenter && (
                    <ArrowUpRight className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
                  )}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Control bar with Auto · 2x toggle + Prev/Next */}
      <div className="mt-8 flex items-center justify-center gap-3.5">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous video card"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/6 text-white transition hover:border-[#60A5FA] hover:bg-[#1D4ED8] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => setAutoPlaying((p) => !p)}
          aria-label={autoPlaying ? 'Pause automatic rotation' : 'Resume automatic rotation'}
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-[0.7rem] font-bold tracking-[0.18em] text-[#050814] uppercase transition hover:bg-[#DBEAFE] cursor-pointer"
        >
          {autoPlaying && !prefersReduced ? (
            <Pause className="h-3 w-3 text-[#1D4ED8]" aria-hidden="true" />
          ) : (
            <Play className="h-3 w-3 fill-current text-[#1D4ED8]" aria-hidden="true" />
          )}
          <span>
            Auto · 2x · {String(active + 1).padStart(2, '0')} / {String(DECK_CARDS.length).padStart(2, '0')}
          </span>
        </button>

        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next video card"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/6 text-white transition hover:border-[#60A5FA] hover:bg-[#1D4ED8] cursor-pointer"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
