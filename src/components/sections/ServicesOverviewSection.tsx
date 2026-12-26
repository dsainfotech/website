import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SITE_CONFIG,
  SITE_METRICS,
  getFeaturedServices,
  getServicesByCategory,
} from '../../data';
import { SectionHeading } from '../common/SectionHeading';
import { ServiceCard } from '../cards/ServiceCard';
import { Reveal } from '../animations/MotionPrimitives';
import { LinkButton } from '../ui/Button';

type CategoryFilter = 'All' | (typeof SERVICE_CATEGORIES)[number];

export function ServicesOverviewSection() {
  const [selected, setSelected] = useState<CategoryFilter>('All');

  const visibleServices =
    selected === 'All'
      ? getFeaturedServices(SITE_CONFIG.limits.homeFeaturedServices)
      : getServicesByCategory(selected);

  const gridColsClass =
    visibleServices.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3';

  return (
    <section className="border-b border-slate-200 bg-[#F7F9FC] py-12 sm:py-20 lg:py-24 dark:border-white/10 dark:bg-[#0B1020]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            kicker="Capabilities"
            title="Full-spectrum engineering under one roof."
            description="Focused web, mobile, SaaS, design, and cloud practices designed to launch cleanly and stay maintainable."
          />
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4169FF] dark:text-[#22D3EE] hover:underline whitespace-nowrap shrink-0"
          >
            View all {SITE_METRICS.serviceCount} services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div
          role="tablist"
          aria-label="Filter services by practice area"
          className="mt-8 sm:mt-10 flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-[#080D1A] w-fit"
        >
          {(['All', ...SERVICE_CATEGORIES] as CategoryFilter[]).map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(cat)}
                className={`min-h-[36px] rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4169FF] ${
                  active
                    ? 'bg-white text-slate-950 shadow-sm dark:bg-[#4169FF] dark:text-white'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {cat === 'All' ? `Featured (${SITE_METRICS.serviceCount})` : cat.split(' & ')[0]}
              </button>
            );
          })}
        </div>

        <Reveal key={selected} className="mt-10">
          <div className={`grid grid-cols-1 gap-5 sm:gap-6 ${gridColsClass}`}>
            {visibleServices.map((service, idx) => (
              <ServiceCard
                key={service.slug}
                service={service}
                index={idx}
                onTintedSurface
              />
            ))}
          </div>
        </Reveal>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-8 dark:border-white/10">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Need a tailored combination of engineering, cloud, and growth support?
          </p>
          <LinkButton to="/get-a-quote" size="sm">
            <span>Request a Quote</span>
            <ArrowRight className="h-4 w-4" />
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
