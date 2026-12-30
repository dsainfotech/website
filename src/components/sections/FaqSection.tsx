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
    <section className="bg-[#F6F8FB] py-16 sm:py-24 dark:bg-[#0B1020]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              kicker="FAQ"
              title="Straight answers before we start."
              description="Key details on scope, pricing, timelines, mobile development, integrations, and ongoing support."
            />
            <p className="mt-6 text-sm text-slate-600 dark:text-slate-400">
              Have another question?{' '}
              <Link
                to="/contact"
                className="font-medium text-[#2948D6] underline underline-offset-4 dark:text-[#67E8F9]"
              >
                Send us a message
              </Link>
              .
            </p>
          </div>

          <Reveal className="lg:col-span-8">
            <Accordion items={visibleFaqs} />
            {hasMore ? (
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex min-h-[36px] items-center text-sm font-medium text-[#2948D6] underline underline-offset-4 dark:text-[#67E8F9] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F79FF] rounded"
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
