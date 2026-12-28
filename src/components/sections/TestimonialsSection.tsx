import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../../data';
import { SectionHeading } from '../common/SectionHeading';
import { EASE_SETTLE } from '../animations/MotionPrimitives';

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS_DATA[index];

  const handlePrev = () =>
    setIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  const handleNext = () =>
    setIndex((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));

  return (
    <section className="border-b border-slate-200 py-12 sm:py-20 lg:py-24 dark:border-white/10">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            kicker="Client Perspectives"
            title="Trusted by founders and teams building real products."
            description="Stories from the organizations behind Toeato, StockForge, SajhaBook, Pradeshik Khabar, WeAreKids, and Raut Legal Associates."
          />

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 text-slate-700 transition-colors hover:border-[#4169FF] hover:text-[#4169FF] dark:border-white/15 dark:text-slate-200 dark:hover:border-[#22D3EE] dark:hover:text-[#22D3EE] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 text-slate-700 transition-colors hover:border-[#4169FF] hover:text-[#4169FF] dark:border-white/15 dark:text-slate-200 dark:hover:border-[#22D3EE] dark:hover:text-[#22D3EE] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 rounded-2xl border border-slate-200 bg-[#F7F9FC] p-6 sm:p-10 lg:p-12 dark:border-white/10 dark:bg-[#0B1020]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: EASE_SETTLE }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end"
            >
              <div className="lg:col-span-8">
                <div
                  role="img"
                  className="flex items-center gap-1 text-amber-500"
                  aria-label={`${current.rating} out of 5 stars`}
                >
                  {Array.from({ length: current.rating }).map((_, idx) => (
                    <Star key={idx} aria-hidden="true" className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-5 font-display text-lg sm:text-xl lg:text-2xl font-medium leading-relaxed sm:leading-snug tracking-tight text-slate-900 dark:text-slate-50">
                  “{current.review}”
                </blockquote>
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600 dark:text-slate-400">
                  <span>{current.outcome}</span>
                  {current.projectSlug ? (
                    <Link
                      to={`/portfolio/${current.projectSlug}`}
                      className="inline-flex min-h-[28px] items-center gap-1 font-medium text-[#2F54EB] dark:text-[#22D3EE] underline underline-offset-2"
                    >
                      <span>View {current.company} case study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  ) : null}
                </div>
              </div>

              <div className="lg:col-span-4 flex items-center gap-4 lg:justify-end">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#4169FF] font-display text-sm font-semibold text-white">
                  {current.initials}
                </div>
                <div>
                  <p className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                    {current.name}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {current.role ? `${current.role} · ${current.company}` : current.company}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {current.location}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center gap-0.5 pt-5 border-t border-slate-200 dark:border-white/10">
            {TESTIMONIALS_DATA.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`View testimonial ${idx + 1} from ${item.name}`}
                onClick={() => setIndex(idx)}
                className="flex min-h-[36px] items-center px-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4169FF] rounded"
              >
                <span
                  aria-hidden="true"
                  className={`block h-1.5 rounded-full transition-all ${
                    idx === index
                      ? 'w-8 bg-[#4169FF] dark:bg-[#22D3EE]'
                      : 'w-2 bg-slate-300 hover:bg-slate-400 dark:bg-white/25 dark:hover:bg-white/40'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
