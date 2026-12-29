import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BRAND } from '../../data/brand';

interface IntroSequenceProps {
  onComplete: () => void;
}

const SESSION_KEY = 'combass_intro_seen_v1';

/**
 * 5-second cinematic 3D brand logo reveal in obsidian black, royal blue, and crisp white.
 * Uses the real Combass Holidays emblem layered in true CSS 3D depth with metallic sheen.
 * Plays once per session, includes a Skip Intro button, and respects reduced motion.
 */
export function IntroSequence({ onComplete }: IntroSequenceProps) {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<'glow' | 'emerge' | 'assemble' | 'exit'>('glow');
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible || prefersReduced) {
      if (prefersReduced && visible) {
        try {
          window.sessionStorage.setItem(SESSION_KEY, '1');
        } catch {
          // ignore storage restrictions
        }
        setVisible(false);
      }
      onComplete();
      return;
    }

    const t1 = window.setTimeout(() => setPhase('emerge'), 650);
    const t2 = window.setTimeout(() => setPhase('assemble'), 2300);
    const t3 = window.setTimeout(() => setPhase('exit'), 4300);
    const t4 = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // ignore storage restrictions
      }
      setVisible(false);
      onComplete();
    }, 5200);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [visible, prefersReduced, onComplete]);

  const handleSkip = () => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage restrictions
    }
    setPhase('exit');
    window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 280);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Combass Holidays opening introduction"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === 'exit' ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#050814] text-white"
        >
          {/* Scene 1: Ambient royal-blue & electric-cyan radial light */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: phase === 'glow' ? 0.55 : phase === 'exit' ? 0 : 0.9,
              scale: phase === 'glow' ? 0.85 : 1.18,
            }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute h-[460px] w-[460px] rounded-full blur-[95px]"
            style={{
              background:
                'radial-gradient(circle, rgba(37,99,235,0.52) 0%, rgba(14,165,233,0.25) 38%, rgba(79,70,229,0.12) 64%, transparent 75%)',
            }}
          />

          {/* Subtle architectural concentric ring */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{
              opacity: phase === 'glow' ? 0.25 : 0.45,
              scale: phase === 'exit' ? 1.5 : 1,
              rotate: 360,
            }}
            transition={{
              opacity: { duration: 1.1 },
              scale: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
              rotate: { duration: 22, ease: 'linear', repeat: Infinity },
            }}
            className="pointer-events-none absolute h-[280px] w-[280px] rounded-full border border-[#3B82F6]/25 md:h-[340px] md:w-[340px]"
          />

          {/* Scene 2–4: 3D Metallic Brand Emblem Stage */}
          <div className="logo-3d-stage relative z-10 flex flex-col items-center">
            <motion.div
              className="logo-3d-card relative flex h-36 w-36 items-center justify-center rounded-full border border-[#60A5FA]/35 bg-gradient-to-br from-[#0A1128] via-[#0F1D44] to-[#050814] p-5 shadow-[0_24px_80px_rgba(29,78,216,0.45)] md:h-44 md:w-44"
              initial={{
                opacity: 0,
                scale: 0.52,
                rotateY: -48,
                rotateX: 18,
              }}
              animate={{
                opacity: 1,
                scale: phase === 'exit' ? 0.62 : 1,
                y: phase === 'exit' ? -220 : 0,
                rotateY: phase === 'glow' ? -28 : phase === 'emerge' ? 18 : 0,
                rotateX: phase === 'emerge' ? -6 : 0,
              }}
              transition={{
                duration: phase === 'exit' ? 0.8 : 1.5,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* Depth bevel back plate */}
              <span
                aria-hidden="true"
                className="absolute inset-[3px] rounded-full border border-white/12"
              />
              {/* Metallic sheen overlay */}
              <span
                aria-hidden="true"
                className="metallic-sweep pointer-events-none absolute inset-0 rounded-full opacity-55"
              />
              <img
                src="/images/combass-emblem-dark.png"
                alt="Combass Holidays 3D Emblem"
                className="relative z-10 h-full w-full object-contain drop-shadow-[0_6px_22px_rgba(56,189,248,0.5)]"
              />
            </motion.div>

            {/* Scene 5: COMBASS HOLIDAYS wordmark */}
            <motion.div
              initial={{ opacity: 0, y: 20, letterSpacing: '0.45em' }}
              animate={{
                opacity: phase === 'assemble' ? 1 : phase === 'exit' ? 0 : 0,
                y: phase === 'assemble' ? 0 : 18,
                letterSpacing: phase === 'assemble' ? '0.28em' : '0.4em',
              }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 text-center"
            >
              <p className="font-sans text-2xl font-bold tracking-[0.28em] text-white md:text-4xl">
                COMB
                <span className="bg-gradient-to-b from-[#38BDF8] via-[#2563EB] to-[#6366F1] bg-clip-text text-transparent">
                  Λ
                </span>
                SS
              </p>
              <div className="mt-2.5 flex items-center justify-center gap-3">
                <span className="h-px w-8 bg-[#3B82F6]/70" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.38em] text-[#93C5FD] uppercase md:text-sm">
                  Holidays
                </span>
                <span className="h-px w-8 bg-[#3B82F6]/70" aria-hidden="true" />
              </div>
            </motion.div>

            {/* Scene 6: Primary Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{
                opacity: phase === 'assemble' ? 0.92 : 0,
                y: phase === 'assemble' ? 0 : 10,
              }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-[0.68rem] font-medium tracking-[0.26em] text-[#CBD5E1] uppercase md:text-xs"
            >
              {BRAND.tagline}
            </motion.p>
          </div>

          {/* Skip Intro button (always accessible immediately) */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute right-6 bottom-6 z-20 border border-white/25 bg-white/5 px-4 py-2 text-[0.68rem] font-semibold tracking-[0.18em] text-white/90 uppercase backdrop-blur-sm transition hover:border-[#60A5FA] hover:bg-[#1D4ED8]/30 md:right-10 md:bottom-10 cursor-pointer"
          >
            Skip Intro
          </button>

          {/* Subtle progress hairline */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 4.5, ease: 'linear' }}
            className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#1D4ED8] via-[#38BDF8] to-[#6366F1]"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
