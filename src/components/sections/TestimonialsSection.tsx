import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play, Star } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../../data';
import { SectionHeading } from '../common/SectionHeading';
import { EASE_SETTLE } from '../animations/MotionPrimitives';

const AUTO_SLIDE_INTERVAL_MS = 6000;

const SLIDE_VARIANTS = {
  enter: ({ dir, reduced }: { dir: number; reduced: boolean }) => ({
    opacity: 0,
    x: reduced ? 0 : dir * 24,
  }),
  center: { opacity: 1, x: 0 },
  exit: ({ dir, reduced }: { dir: number; reduced: boolean }) => ({
    opacity: 0,
    x: reduced ? 0 : dir * -24,
  }),
};

export function TestimonialsSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isAutoPaused, setIsAutoPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);

  const count = TESTIMONIALS_DATA.length;
  const current = TESTIMONIALS_DATA[index];
  const isPlaying =
    count > 1 &&
    !prefersReducedMotion &&
    !isAutoPaused &&
    !isHovering &&
    !isFocusWithin &&
    !isTabHidden;

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setTimeout(() => {
      setDirection(1);
      setIndex((prev) => (prev === count - 1 ? 0 : prev + 1));
    }, AUTO_SLIDE_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [index, isPlaying, count]);

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev === 0 ? count - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev === count - 1 ? 0 : prev + 1));
  };

  const handleSelect = (targetIdx: number) => {
    if (targetIdx === index) return;
    setDirection(targetIdx > index ? 1 : -1);
    setIndex(targetIdx);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      className="border-b border-slate-200 py-12 sm:py-20 lg:py-24 dark:border-white/10"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onFocus={() => setIsFocusWithin(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocusWithin(false);
        }
      }}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            kicker="Client Perspectives"
            title="Trusted by founders and teams building real products."
          />

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-700 transition-colors hover:border-[#4F79FF] hover:text-[#2948D6] dark:border-white/15 dark:text-slate-200 dark:hover:border-[#67E8F9] dark:hover:text-[#67E8F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F79FF] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-700 transition-colors hover:border-[#4F79FF] hover:text-[#2948D6] dark:border-white/15 dark:text-slate-200 dark:hover:border-[#67E8F9] dark:hover:text-[#67E8F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F79FF] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-12 overflow-hidden border-t border-slate-200 pt-10 dark:border-white/[0.08]">
          <div aria-live={isPlaying ? 'off' : 'polite'} aria-atomic="true">
            <AnimatePresence
              mode="wait"
              custom={{ dir: direction, reduced: prefersReducedMotion }}
              initial={false}
            >
              <motion.div
                key={current.id}
                custom={{ dir: direction, reduced: prefersReducedMotion }}
                variants={SLIDE_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: prefersReducedMotion ? 0.15 : 0.32, ease: EASE_SETTLE }}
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
                  <blockquote className="mt-6 font-display text-xl sm:text-2xl lg:text-[28px] font-medium leading-[1.35] tracking-[-0.02em] text-slate-950 dark:text-slate-50 max-w-[38ch]">
                    “{current.review}”
                  </blockquote>
                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600 dark:text-slate-400">
                    <span>{current.outcome}</span>
                    {current.projectSlug ? (
                      <Link
                        to={`/portfolio/${current.projectSlug}`}
                        className="inline-flex min-h-[28px] items-center gap-1 font-medium text-[#2948D6] dark:text-[#67E8F9] underline underline-offset-4"
                      >
                        <span>View {current.company} case study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : null}
                  </div>
                </div>

                <div className="lg:col-span-4 flex items-center gap-3.5 lg:justify-end">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#2948D6] font-display text-xs font-semibold text-white">
                    {current.initials}
                  </div>
                  <div>
                    <p className="font-display text-[15px] font-semibold text-slate-950 dark:text-slate-100">
                      {current.name}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {current.role ? `${current.role} · ${current.company}` : current.company}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {current.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-0.5">
              {TESTIMONIALS_DATA.map((item, idx) => {
                const active = idx === index;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`View testimonial ${idx + 1} from ${item.name}`}
                    aria-current={active ? 'true' : undefined}
                    onClick={() => handleSelect(idx)}
                    className="flex min-h-[36px] items-center px-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F79FF] rounded"
                  >
                    <span
                      aria-hidden="true"
                      className={`relative block h-1 overflow-hidden rounded-full transition-all duration-300 ${
                        active
                          ? 'w-12 bg-slate-200 dark:bg-white/20'
                          : 'w-2.5 bg-slate-300 hover:bg-slate-400 dark:bg-white/25 dark:hover:bg-white/40'
                      }`}
                    >
                      {active ? (
                        isPlaying ? (
                          <motion.span
                            key={`progress-${current.id}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: AUTO_SLIDE_INTERVAL_MS / 1000,
                              ease: 'linear',
                            }}
                            style={{ transformOrigin: 'left' }}
                            className="block h-full w-full rounded-full bg-[#2948D6] dark:bg-[#67E8F9]"
                          />
                        ) : (
                          <span className="block h-full w-full rounded-full bg-[#2948D6] dark:bg-[#67E8F9]" />
                        )
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>

            {count > 1 && !prefersReducedMotion ? (
              <button
                type="button"
                onClick={() => setIsAutoPaused((prev) => !prev)}
                aria-label={isAutoPaused ? 'Resume auto-slide' : 'Pause auto-slide'}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:border-[#4F79FF] hover:text-[#2948D6] dark:border-white/15 dark:text-slate-300 dark:hover:border-[#67E8F9] dark:hover:text-[#67E8F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F79FF] cursor-pointer"
              >
                {isAutoPaused ? (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
