import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { Reveal } from '../ui/Reveal';

interface ReelItem {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  poster?: string;
}

// Note: Verified from rendered frame titles:
// reel-turkey.mp4 displays Vietnam flag tower; reel-vietnam.mp4 displays "TURKEY".
const REELS: readonly ReelItem[] = [
  {
    id: 'reel-combass',
    title: 'Combass Holidays',
    subtitle: 'Signature Travel Film',
    src: '/videos/reel-combass.mp4',
  },
  {
    id: 'reel-montage',
    title: 'Global Highlights',
    subtitle: 'Travel Montage Worldwide',
    src: '/videos/hero-montage.mp4',
    poster: '/images/hero-savannah.webp',
  },
  {
    id: 'reel-kenya',
    title: 'Kenya',
    subtitle: 'Masai Mara Balloon & Savannah',
    src: '/videos/reel-kenya.mp4',
    poster: '/images/pkg-hot-air-balloon.webp',
  },
  {
    id: 'reel-dubai',
    title: 'Dubai',
    subtitle: 'Architectural Skylines & Coast',
    src: '/videos/reel-dubai.mp4',
    poster: '/images/dest-dubai.webp',
  },
  {
    id: 'reel-vietnam',
    title: 'Vietnam',
    subtitle: 'City Nights & Culture',
    src: '/videos/reel-turkey.mp4',
  },
  {
    id: 'reel-paris',
    title: 'Paris',
    subtitle: 'European Elegance',
    src: '/videos/reel-paris.mp4',
  },
  {
    id: 'reel-turkey',
    title: 'Turkey',
    subtitle: 'Heritage & Horizons',
    src: '/videos/reel-vietnam.mp4',
  },
] as const;

// Scroll speed multiplier — higher = faster horizontal travel per page-scroll px
const SCROLL_SPEED = 1.6;

export function ReelsShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 });
  const rafRef = useRef<number>(0);
  const targetScrollRef = useRef(0);
  const currentScrollRef = useRef(0);
  const isTouchDevice = useRef(false);

  const [pausedMap, setPausedMap] = useState<Record<string, boolean>>({});
  const [isDragging, setIsDragging] = useState(false);

  // Detect touch device once on mount
  useEffect(() => {
    isTouchDevice.current =
      'ontouchstart' in window || navigator.maxTouchPoints > 0;
  }, []);

  // Play only the reel cards currently visible in the swipeable track.
  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const video = entry.target as HTMLVideoElement;
          const shouldPlay = entry.isIntersecting && !pausedMap[video.id];
          if (shouldPlay) {
            video.muted = true;
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      },
      { root: track, threshold: 0.55 }
    );
    for (const reel of REELS) {
      const video = document.getElementById(reel.id);
      if (video) io.observe(video);
    }
    return () => io.disconnect();
  }, [pausedMap]);

  // ── Scroll-driven horizontal movement ────────────────────────────────────
  // When the section is in view, page scroll is converted to horizontal
  // scrollLeft on the track. A lerp RAF loop smooths the motion.
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    // On touch devices the browser's native momentum swipe is enough —
    // skip the scroll hijack so the page doesn't feel locked.
    if (isTouchDevice.current) return;

    let isInView = false;
    let sectionTop = 0;
    let sectionScrollRange = 0;

    const measure = () => {
      const rect = section.getBoundingClientRect();
      sectionTop = rect.top + window.scrollY;
      // Extra page-scroll distance allocated to this section for the effect
      sectionScrollRange = track.scrollWidth - track.clientWidth;
    };

    // IntersectionObserver to know when section enters/leaves viewport
    const observer = new IntersectionObserver(
      (entries) => {
        isInView = entries[0].isIntersecting;
        if (isInView) measure();
      },
      { threshold: 0.05 },
    );
    observer.observe(section);

    // rAF lerp loop — runs only when in view
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const tick = () => {
      rafRef.current = requestAnimationFrame(tick);
      if (!isInView) return;
      const next = lerp(currentScrollRef.current, targetScrollRef.current, 0.1);
      if (Math.abs(next - currentScrollRef.current) < 0.3) {
        currentScrollRef.current = targetScrollRef.current;
      } else {
        currentScrollRef.current = next;
      }
      track.scrollLeft = currentScrollRef.current;
    };
    rafRef.current = requestAnimationFrame(tick);

    const onScroll = () => {
      if (!isInView || isTouchDevice.current) return;
      const scrollY = window.scrollY;
      const progress = Math.max(
        0,
        Math.min(1, (scrollY - sectionTop + window.innerHeight * 0.6) / (window.innerHeight * 1.2)),
      );
      targetScrollRef.current = progress * sectionScrollRange * SCROLL_SPEED;
      targetScrollRef.current = Math.max(
        0,
        Math.min(targetScrollRef.current, sectionScrollRange),
      );
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      observer.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // ── Arrow button navigation ───────────────────────────────────────────────
  const scrollByCards = (dir: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.72, 420);
    const next = el.scrollLeft + (dir === 'next' ? step : -step);
    targetScrollRef.current = Math.max(
      0,
      Math.min(next, el.scrollWidth - el.clientWidth),
    );
    // Also direct-scroll for instant feedback on touch / when rAF loop is off
    el.scrollBy({ left: dir === 'next' ? step : -step, behavior: 'smooth' });
  };

  // ── Drag-to-scroll (desktop) ──────────────────────────────────────────────
  const onMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
    };
    setIsDragging(true);
  };

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    const el = trackRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const newLeft =
      dragState.current.scrollLeft - (x - dragState.current.startX) * 1.4;
    el.scrollLeft = newLeft;
    // Keep target in sync so the lerp loop doesn't fight the drag
    targetScrollRef.current = newLeft;
    currentScrollRef.current = newLeft;
  };

  const stopDrag = () => {
    dragState.current.active = false;
    setIsDragging(false);
  };

  // ── Play / pause toggle ───────────────────────────────────────────────────
  const togglePlay = (id: string) => {
    const vid = document.getElementById(id) as HTMLVideoElement | null;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setPausedMap((m) => ({ ...m, [id]: false }));
    } else {
      vid.pause();
      setPausedMap((m) => ({ ...m, [id]: true }));
    }
  };

  return (
    <section
      id="reels"
      ref={sectionRef}
      aria-label="Destination motion reels"
      className="section-obsidian relative overflow-hidden py-16 md:py-24 lg:py-28"
    >
      {/* Header */}
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <p className="eyebrow-light">Destination Films</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.8rem)] leading-[1.04] font-light text-white">
              Moments in Motion
            </h2>
          </Reveal>

          <div className="flex flex-wrap items-center gap-3">
            <p className="max-w-[200px] text-xs leading-relaxed text-[#B6C2D9] hidden sm:block">
              Scroll or swipe to browse destination films.
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => scrollByCards('prev')}
                aria-label="Scroll reels left"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/6 text-white transition hover:border-[#60A5FA] hover:bg-[#1D4ED8] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCards('next')}
                aria-label="Scroll reels right"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/6 text-white transition hover:border-[#60A5FA] hover:bg-[#1D4ED8] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Video track ── */}
      <div
        ref={trackRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        data-lenis-prevent
        className={[
          'mt-10 flex gap-4 overflow-x-auto no-scrollbar',
          'snap-x snap-mandatory',
          'px-5 pb-4 md:px-10 lg:px-14',
          'select-none touch-pan-x',
          isDragging ? 'cursor-grabbing' : 'cursor-grab',
        ].join(' ')}
        style={{ scrollBehavior: 'auto' }}
      >
        {REELS.map((reel) => {
          const isPaused = Boolean(pausedMap[reel.id]);
          return (
            <div
              key={reel.id}
              className={[
                'group relative shrink-0 snap-start overflow-hidden',
                'border border-white/14 bg-[#0A1128]',
                // Responsive card widths
                'w-[80vw] max-w-[260px]',      // mobile: one card almost full-width
                'sm:w-[46vw] sm:max-w-[280px]', // ≥640: ~2 cards
                'md:w-[32vw] md:max-w-[300px]', // ≥768: ~3 cards
                'lg:w-[260px] lg:max-w-none',   // ≥1024: fixed
                'aspect-[9/16]',
              ].join(' ')}
            >
              <video
                id={reel.id}
                src={reel.src}
                poster={reel.poster}
                loop
                muted
                playsInline
                preload="metadata"
                className="pointer-events-none h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Dark overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050814]/90 via-transparent to-[#050814]/25" />

              {/* Play / Pause button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  togglePlay(reel.id);
                }}
                aria-label={
                  isPaused
                    ? `Play ${reel.title} preview`
                    : `Pause ${reel.title} preview`
                }
                className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[#050814]/65 text-white backdrop-blur-sm transition hover:border-[#60A5FA] hover:bg-[#1D4ED8]/75 cursor-pointer"
              >
                {isPaused ? (
                  <Play className="h-3.5 w-3.5 fill-current" />
                ) : (
                  <Pause className="h-3.5 w-3.5" />
                )}
              </button>

              {/* Title */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4">
                <p className="font-display text-xl font-normal text-white sm:text-2xl">
                  {reel.title}
                </p>
                <p className="mt-0.5 text-[0.7rem] text-[#CBD5E1] sm:text-[0.72rem]">
                  {reel.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile hint */}
      <p className="mt-4 px-5 text-center text-[0.68rem] text-[#B6C2D9]/60 sm:hidden">
        Swipe to browse all films
      </p>
    </section>
  );
}
