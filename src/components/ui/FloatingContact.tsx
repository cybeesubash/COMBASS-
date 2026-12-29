import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Phone, X } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../../data/brand';

export function FloatingContact() {
  const [open, setOpen] = useState(false);

  const waUrl = buildWhatsAppUrl(
    'Hello Combass Holidays! I would like to enquire about Andaman, Kashmir, or Kenya Safari packages.'
  );

  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-3 md:right-7 md:bottom-7">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="flex w-[258px] flex-col gap-2.5 border border-white/15 bg-[#0A1128]/96 p-4 text-white shadow-[0_20px_50px_rgba(5,8,20,0.5)] backdrop-blur-md"
          >
            <p className="text-xs font-semibold tracking-[0.1em] text-white uppercase">
              Combass Travel Desk
            </p>
            <p className="text-[0.72rem] leading-relaxed text-[#CBD5E1]">
              Nagercoil Office · GST {BRAND.gstin}
            </p>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center justify-center gap-2 bg-[#16A34A] px-4 py-2.5 text-xs font-semibold tracking-[0.06em] text-white uppercase transition hover:bg-[#15803D]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Desk
            </a>

            <a
              href={`tel:${BRAND.kenyaSpecialist.tel}`}
              className="inline-flex items-center justify-center gap-2 bg-[#1D4ED8] px-4 py-2.5 text-xs font-semibold tracking-[0.06em] text-white uppercase transition hover:bg-[#2563EB]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {BRAND.kenyaSpecialist.display}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2.5">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Combass Holidays"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-[0_10px_28px_rgba(22,163,74,0.35)] transition hover:scale-105 hover:bg-[#15803D]"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? 'Close quick contact options' : 'Open call and WhatsApp options'}
          className="inline-flex h-12 items-center gap-2 rounded-full border border-[#60A5FA]/40 bg-gradient-to-r from-[#1D4ED8] to-[#0284C7] px-5 text-xs font-semibold tracking-[0.12em] text-white uppercase shadow-[0_10px_28px_rgba(29,78,216,0.42)] transition hover:scale-[1.03] cursor-pointer"
        >
          {open ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Phone className="h-4 w-4" aria-hidden="true" />
          )}
          <span className="hidden sm:inline">{open ? 'Close' : 'Plan Trip'}</span>
        </button>
      </div>
    </div>
  );
}
