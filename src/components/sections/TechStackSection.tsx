import { Link } from 'react-router-dom';
import { ArrowRight, Cloud, Database, Monitor, Smartphone } from 'lucide-react';
import { TECH_STACK_GROUPS } from '../../data';
import { SectionHeading } from '../common/SectionHeading';
import { TechIcon } from '../common/TechIcon';
import { Reveal } from '../animations/MotionPrimitives';

const GROUP_ICONS = {
  '01': Monitor,
  '02': Smartphone,
  '03': Database,
  '04': Cloud,
} as const;

export function TechStackSection() {
  return (
    <section
      id="technology"
      className="border-b border-slate-200 py-12 sm:py-20 lg:py-24 dark:border-white/10"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            kicker="Technology & Craft"
            title="Modern, proven tools chosen for longevity."
            description="We favor maintainable languages, fast edge hosting, and regional payment readiness over short-lived hype."
          />
          <Link
            to="/solutions"
            className="inline-flex min-h-[32px] items-center gap-1.5 text-sm font-medium text-[#2F54EB] dark:text-[#22D3EE] hover:underline whitespace-nowrap shrink-0"
          >
            Explore business solutions
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <Reveal className="mt-10 sm:mt-12">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 border-t border-slate-200 pt-8 dark:border-white/10">
            {TECH_STACK_GROUPS.map((group) => {
              const CategoryIcon = GROUP_ICONS[group.number as keyof typeof GROUP_ICONS] ?? Monitor;
              return (
                <div key={group.number} className="flex flex-col">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 dark:border-white/12 dark:bg-white/[0.03] dark:text-slate-300">
                      <CategoryIcon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400">
                      {group.number}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
                    {group.category}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {group.summary}
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm text-slate-700 dark:text-slate-300 border-t border-slate-100 pt-4 dark:border-white/8">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <TechIcon
                          name={item}
                          className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
