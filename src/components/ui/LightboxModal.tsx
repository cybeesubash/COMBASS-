import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { LandscapeSlide } from '../../data/destinations';

interface LightboxModalProps {
  slides: readonly LandscapeSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  slides,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && slides[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % slides.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, slides.length, onClose, onChangeIndex]);

  const current = activeIndex !== null ? slides[activeIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${current.title} — ${current.country} landscape`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050814]/96 p-4 md:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#93C5FD]/40 bg-[#050814]/70 text-[#FFFFFF] transition hover:border-[#2563EB] hover:text-[#2563EB] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
            }}
            aria-label="Previous landscape"
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-[#93C5FD]/35 bg-[#050814]/75 text-[#FFFFFF] transition hover:border-[#2563EB] hover:text-[#2563EB] md:left-7 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex + 1) % slides.length);
            }}
            aria-label="Next landscape"
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-[#93C5FD]/35 bg-[#050814]/75 text-[#FFFFFF] transition hover:border-[#2563EB] hover:text-[#2563EB] md:right-7 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <motion.figure
            key={current.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="relative flex max-h-[88vh] w-full max-w-5xl flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="overflow-hidden border border-[#93C5FD]/20 bg-[#050814]">
              <img
                src={current.image}
                alt={current.alt}
                className="max-h-[70vh] w-full object-contain"
              />
            </div>
            <figcaption className="mt-4 flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
              <div>
                <p className="eyebrow-light">
                  {current.country} · {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(slides.length).padStart(2, '0')}
                </p>
                <h3 className="mt-1 font-display text-2xl font-normal text-[#FFFFFF] md:text-3xl">
                  {current.title}
                </h3>
              </div>
              <p className="max-w-md text-sm text-[#CBD5E1]">{current.caption}</p>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
