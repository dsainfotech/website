import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { EASE_SETTLE } from '../animations/MotionPrimitives';

export interface AccordionEntry {
  id: string;
  question: string;
  answer: string;
}

export function Accordion({ items }: { items: AccordionEntry[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-slate-200 dark:divide-white/10 border-t border-slate-200 dark:border-white/10">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`panel-${item.id}`}
              id={`trigger-${item.id}`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="group flex w-full items-center justify-between gap-6 py-6 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F79FF] cursor-pointer"
            >
              <span
                className={`font-display text-base sm:text-[17px] font-medium tracking-[-0.015em] transition-colors ${
                  isOpen
                    ? 'text-slate-950 dark:text-white'
                    : 'text-slate-900 group-hover:text-[#2948D6] dark:text-slate-100 dark:group-hover:text-[#67E8F9]'
                }`}
              >
                {item.question}
              </span>
              <Plus
                className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                  isOpen
                    ? 'rotate-45 text-[#2948D6] dark:text-[#67E8F9]'
                    : 'text-slate-400 group-hover:text-slate-700 dark:text-slate-500 dark:group-hover:text-slate-200'
                }`}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={`panel-${item.id}`}
                  role="region"
                  aria-labelledby={`trigger-${item.id}`}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: EASE_SETTLE }}
                  className="pb-6 sm:pr-10"
                >
                  <p className="text-[15px] leading-[1.65] text-slate-600 dark:text-slate-400 max-w-[64ch]">
                    {item.answer}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
