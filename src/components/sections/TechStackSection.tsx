import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TECH_STACK_GROUPS } from '../../data';
import { SectionHeading } from '../common/SectionHeading';
import { TechIcon } from '../common/TechIcon';
import { Reveal } from '../animations/MotionPrimitives';

export function TechStackSection() {
  return (
    <section
      id="technology"
      className="border-b border-slate-200 py-16 sm:py-24 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            kicker="Technology & Craft"
            title="Proven tools chosen for long-term clarity."
            description="We favor maintainable languages, fast edge hosting, and regional payment readiness over short-lived hype."
          />
          <Link
            to="/solutions"
            className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-slate-900 underline decoration-slate-300 underline-offset-[6px] transition-colors hover:text-[#2948D6] hover:decoration-[#2948D6] dark:text-slate-100 dark:decoration-white/25 dark:hover:text-[#67E8F9] dark:hover:decoration-[#67E8F9] whitespace-nowrap shrink-0"
          >
            Explore business solutions
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <Reveal className="mt-12">
          <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/[0.08] dark:border-white/[0.08]">
            {TECH_STACK_GROUPS.map((group) => (
              <div
                key={group.number}
                className="grid grid-cols-1 gap-6 py-7 lg:grid-cols-12 lg:items-center lg:gap-10"
              >
                <div className="lg:col-span-5">
                  <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-slate-950 dark:text-white">
                    {group.category}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 max-w-[44ch]">
                    {group.summary}
                  </p>
                </div>

                <ul className="lg:col-span-7 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 text-sm text-slate-800 dark:text-slate-200">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <TechIcon
                        name={item}
                        className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
