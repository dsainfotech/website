import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TECH_CATALOG, TECH_CATALOG_CATEGORIES } from '../../data';
import { SectionHeading } from '../common/SectionHeading';
import { TechIcon } from '../common/TechIcon';
import { Reveal } from '../animations/MotionPrimitives';

interface TechStackSectionProps {
  variant?: 'marquee' | 'grid';
  showSolutionsLink?: boolean;
  className?: string;
}

const MARQUEE_ROW_ONE = TECH_CATALOG.slice(0, 15);
const MARQUEE_ROW_TWO = TECH_CATALOG.slice(15);

export function TechStackSection({
  variant = 'marquee',
  showSolutionsLink = true,
  className = '',
}: TechStackSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  if (variant === 'marquee') {
    return (
      <section
        id="technology"
        className={`border-b border-slate-200 py-14 sm:py-20 dark:border-white/[0.08] ${className}`}
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              kicker="Technologies We Use"
              title="Modern tools chosen for speed and reliability."
              description="From web interfaces and cross-platform mobile apps to cloud APIs and scalable databases."
            />
            <Link
              to="/services#technology"
              className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-slate-900 underline decoration-slate-300 underline-offset-[6px] transition-colors hover:text-[#2948D6] hover:decoration-[#2948D6] dark:text-slate-100 dark:decoration-white/25 dark:hover:text-[#67E8F9] dark:hover:decoration-[#67E8F9] whitespace-nowrap shrink-0"
            >
              View full stack ({TECH_CATALOG.length})
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Continuous Horizontal Scroll Marquee (pauses on hover/focus) */}
        <div
          className="mt-10 space-y-3.5 overflow-x-clip"
          aria-label="Technologies we work with"
        >
          {/* Row 1: left scroll */}
          <div className="tech-marquee-viewport mx-auto max-w-[1440px]">
            <div className="tech-marquee-track">
              {[...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE].map((tech, idx) => (
                <div
                  key={`r1-${tech.name}-${idx}`}
                  aria-hidden={idx >= MARQUEE_ROW_ONE.length}
                  className={`mr-3.5 flex shrink-0 items-center gap-3 rounded-lg border border-slate-200/90 bg-white px-4 py-3 transition-colors duration-150 dark:border-white/[0.08] dark:bg-[#0B1020] ${tech.hoverBgClass}`}
                >
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center ${tech.iconClass}`}>
                    <TechIcon name={tech.name} className="h-5 w-5" />
                  </span>
                  <span className="font-display text-sm font-medium tracking-[-0.01em] text-slate-900 dark:text-slate-100 whitespace-nowrap">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: reverse scroll */}
          <div className="tech-marquee-viewport mx-auto max-w-[1440px]">
            <div className="tech-marquee-track-reverse">
              {[...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO].map((tech, idx) => (
                <div
                  key={`r2-${tech.name}-${idx}`}
                  aria-hidden={idx >= MARQUEE_ROW_TWO.length}
                  className={`mr-3.5 flex shrink-0 items-center gap-3 rounded-lg border border-slate-200/90 bg-white px-4 py-3 transition-colors duration-150 dark:border-white/[0.08] dark:bg-[#0B1020] ${tech.hoverBgClass}`}
                >
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center ${tech.iconClass}`}>
                    <TechIcon name={tech.name} className="h-5 w-5" />
                  </span>
                  <span className="font-display text-sm font-medium tracking-[-0.01em] text-slate-900 dark:text-slate-100 whitespace-nowrap">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-7 max-w-[1280px] px-5 sm:px-8">
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Also integrated on client builds: eSewa, Khalti, Fonepay, Stripe, Google Cloud,
            Kubernetes, Playwright &amp; automated CI/CD pipelines.
          </p>
        </div>
      </section>
    );
  }

  const visibleTech =
    activeCategory === 'All'
      ? TECH_CATALOG
      : TECH_CATALOG.filter((item) => item.category === activeCategory);

  const tabs = ['All', ...TECH_CATALOG_CATEGORIES];

  return (
    <section
      id="technology"
      className={`scroll-mt-20 border-b border-slate-200 py-16 sm:py-24 dark:border-white/[0.08] ${className}`}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            kicker="Full Technology Stack"
            title="Every tool we ship in production."
            description="Browse the complete stack of frameworks, languages, databases, mobile SDKs, cloud platforms, and design tools we maintain across client projects."
          />
          {showSolutionsLink ? (
            <Link
              to="/solutions"
              className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-slate-900 underline decoration-slate-300 underline-offset-[6px] transition-colors hover:text-[#2948D6] hover:decoration-[#2948D6] dark:text-slate-100 dark:decoration-white/25 dark:hover:text-[#67E8F9] dark:hover:decoration-[#67E8F9] whitespace-nowrap shrink-0"
            >
              Explore business solutions
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : null}
        </div>

        {/* Accessible Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technologies by category"
          className="mt-10 flex items-center gap-x-6 overflow-x-auto border-b border-slate-200 dark:border-white/[0.08]"
        >
          {tabs.map((tab) => {
            const count =
              tab === 'All'
                ? TECH_CATALOG.length
                : TECH_CATALOG.filter((item) => item.category === tab).length;
            const isActive = activeCategory === tab;
            const tabSlug = tab.toLowerCase().replace(/[^a-z0-9]+/g, '-');
            return (
              <button
                key={tab}
                id={`tech-tab-${tabSlug}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="tech-tabpanel"
                onClick={() => setActiveCategory(tab)}
                className={`relative -mb-px min-h-[40px] border-b-2 pb-3 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F79FF] rounded-t ${
                  isActive
                    ? 'border-[#2948D6] text-slate-950 dark:border-[#67E8F9] dark:text-white'
                    : 'border-transparent text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <span>{tab === 'All' ? 'All Technologies' : tab}</span>
                <span className="ml-1.5 font-mono text-[11px] tabular-nums text-slate-600 dark:text-slate-400">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Hairline Visual Technology Matrix */}
        <Reveal className="mt-8">
          <div
            id="tech-tabpanel"
            role="tabpanel"
            aria-labelledby={`tech-tab-${activeCategory.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
            className={`grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 dark:border-white/[0.08] dark:bg-white/[0.08] ${
              visibleTech.length <= 4
                ? 'grid-cols-2 sm:grid-cols-4'
                : visibleTech.length <= 6
                  ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'
                  : visibleTech.length <= 8
                    ? 'grid-cols-2 sm:grid-cols-4'
                    : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6'
            }`}
          >
            {visibleTech.map((tech) => (
              <div
                key={tech.name}
                className={`group flex min-w-0 flex-col items-center justify-center bg-white px-3 py-6 sm:px-4 sm:py-7 text-center transition-colors duration-150 dark:bg-[#0B1020] ${tech.hoverBgClass}`}
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center transition-transform duration-150 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:scale-105 ${tech.iconClass}`}
                >
                  <TechIcon name={tech.name} className="h-8 w-8" />
                </div>
                <p className="mt-3.5 max-w-full truncate font-display text-sm font-medium tracking-[-0.01em] text-slate-900 dark:text-slate-100">
                  {tech.name}
                </p>
                <p className="mt-0.5 max-w-full truncate text-[11px] text-slate-600 dark:text-slate-400">
                  {tech.category}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Also integrated on client builds: eSewa, Khalti, Fonepay, Stripe, Google Cloud,
            Kubernetes, Playwright, technical SEO schema &amp; automated CI/CD pipelines.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
