import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GENERAL_FAQS, SITE_CONFIG } from '../../data';
import { SectionHeading } from '../common/SectionHeading';
import { Accordion } from '../ui/Accordion';
import { Reveal } from '../animations/MotionPrimitives';

export function FaqSection() {
  const [showAll, setShowAll] = useState(false);
  const initialCount = SITE_CONFIG.limits.homeFaqs;
  const visibleFaqs = showAll ? GENERAL_FAQS : GENERAL_FAQS.slice(0, initialCount);
  const hasMore = GENERAL_FAQS.length > initialCount;

  return (
    <section className="border-b border-slate-200 bg-[#F7F9FC] py-12 sm:py-20 lg:py-24 dark:border-white/10 dark:bg-[#0B1020]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-8 sm:gap-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              kicker="FAQ"
              title="Straight answers before we start."
              description="Key details on scope, pricing, timelines, mobile development, integrations, and ongoing support."
            />
            <p className="text-sm text-slate-600 dark:text-slate-400 shrink-0">
              Have another question?{' '}
              <Link
                to="/contact"
                className="inline-flex min-h-[28px] items-center font-medium text-[#2948D6] underline underline-offset-2 dark:text-[#67E8F9]"
              >
                Send us a message
              </Link>
              .
            </p>
          </div>
          <Reveal className="w-full">
            <Accordion items={visibleFaqs} />
            {hasMore ? (
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex min-h-[36px] items-center text-sm font-medium text-[#2948D6] underline underline-offset-2 dark:text-[#67E8F9] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F79FF] rounded"
                >
                  {showAll
                    ? 'Show fewer questions'
                    : `Show all ${GENERAL_FAQS.length} questions`}
                </button>
              </div>
            ) : null}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
