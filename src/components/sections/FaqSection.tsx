import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { SAFARI_FAQS } from '../../data/faqs';
import { Reveal } from '../ui/Reveal';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="section-sand relative py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1040px] px-5 md:px-10">
        <Reveal className="text-center">
          <p className="eyebrow-dark">Planning Answers</p>
          <h2 className="mt-3 font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-light text-[#050814]">
            Frequently Asked Questions
          </h2>
        </Reveal>

        <div className="mt-12 border-t border-[#0F1D44]/18">
          {SAFARI_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className="border-b border-[#0F1D44]/18">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left cursor-pointer"
                >
                  <span className="font-display text-2xl font-normal text-[#050814] md:text-[1.65rem]">
                    {faq.question}
                  </span>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#0F1D44]/25 text-[#0F1D44]">
                    {isOpen ? (
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${idx}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-10 text-sm leading-[1.8] text-[#475569] md:text-[0.96rem]">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
