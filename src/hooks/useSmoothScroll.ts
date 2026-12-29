import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * Enables buttery Lenis inertia scrolling strictly on desktop fine-pointer devices
 * while preserving native touch scrolling on mobile/tablet and honoring prefers-reduced-motion.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isFinePointer = window.matchMedia(
      '(pointer: fine) and (min-width: 1024px)'
    ).matches;

    if (prefersReduced || !isFinePointer) return;

    const lenis = new Lenis({
      duration: 1.12,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
}
