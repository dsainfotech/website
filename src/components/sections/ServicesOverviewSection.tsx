import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  SERVICE_CATEGORIES,
  SITE_CONFIG,
  SITE_METRICS,
  getFeaturedServices,
  getServicesByCategory,
} from '../../data';
import { getLucideIcon } from '../../utils/iconMap';
import { SectionHeading } from '../common/SectionHeading';
import { EASE_SETTLE } from '../animations/MotionPrimitives';
import { LinkButton } from '../ui/Button';

type CategoryFilter = 'All' | (typeof SERVICE_CATEGORIES)[number];

const MAX_HOME_SERVICES = SITE_CONFIG.limits.homeFeaturedServices;

export function ServicesOverviewSection() {
  const [selected, setSelected] = useState<CategoryFilter>('All');

  const isAll = selected === 'All';
  const matchedServices = isAll
    ? getFeaturedServices(MAX_HOME_SERVICES)
    : getServicesByCategory(selected);
  const visibleServices = matchedServices.slice(0, MAX_HOME_SERVICES);
  const totalInScope = isAll ? SITE_METRICS.serviceCount : matchedServices.length;
  const hasOverflow = !isAll && matchedServices.length > MAX_HOME_SERVICES;

  const isOdd = visibleServices.length % 2 === 1;
  const lastRowStartDesktop = isOdd
    ? visibleServices.length - 1
    : Math.max(0, visibleServices.length - 2);

  return (
    <section className="border-b border-slate-200 bg-[#F7F9FC] py-12 sm:py-16 lg:py-20 dark:border-white/10 dark:bg-[#0B1020]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            kicker="Capabilities"
            title="Full-spectrum engineering under one roof."
            description="Focused web, mobile, SaaS, design, and cloud practices built to launch cleanly and stay maintainable."
          />
          <Link
            to="/services"
            className="inline-flex min-h-[32px] items-center gap-1.5 text-sm font-medium text-[#2948D6] dark:text-[#67E8F9] hover:underline whitespace-nowrap shrink-0"
          >
            View all {SITE_METRICS.serviceCount} services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter services by practice area"
            className="flex max-w-full items-center gap-1 overflow-x-auto rounded-lg bg-slate-200/70 p-1 dark:bg-[#080D1A]"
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
                  className={`min-h-[34px] shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F79FF] ${
                    active
                      ? 'bg-white text-slate-950 shadow-sm dark:bg-[#2948D6] dark:text-white'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {cat === 'All' ? `Featured (${SITE_METRICS.serviceCount})` : cat.split(' & ')[0]}
                </button>
              );
            })}
          </div>

          <p className="hidden lg:block shrink-0 text-xs text-slate-600 dark:text-slate-400 tabular-nums whitespace-nowrap">
            {`Showing ${visibleServices.length} of ${totalInScope}`}
          </p>
        </div>

        <motion.div
          key={selected}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: EASE_SETTLE }}
          className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#11182C]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            {visibleServices.map((service, idx) => {
              const Icon = getLucideIcon(service.iconName);
              const isLastMobile = idx === visibleServices.length - 1;
              const isLastRowDesktop = idx >= lastRowStartDesktop;
              const isLeftCol = idx % 2 === 0;
              const spanFullOdd = isOdd && isLastMobile;

              return (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className={`group flex items-start gap-4 p-4 sm:px-6 sm:py-5 transition-colors duration-150 hover:bg-slate-50/80 dark:hover:bg-white/[0.03] border-slate-200 dark:border-white/10 ${
                    isLastMobile ? '' : 'border-b'
                  } ${
                    isLastRowDesktop ? 'md:border-b-0' : 'md:border-b'
                  } ${
                    isLeftCol && !spanFullOdd ? 'md:border-r' : ''
                  } ${
                    spanFullOdd ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="flex shrink-0 flex-col items-center gap-1.5 pt-0.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors group-hover:border-[#4F79FF]/40 group-hover:text-[#2948D6] dark:border-white/12 dark:bg-white/[0.03] dark:text-slate-300 dark:group-hover:border-[#67E8F9]/40 dark:group-hover:text-[#67E8F9]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[11px] tabular-nums text-slate-600 dark:text-slate-400">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-base font-semibold tracking-tight text-slate-900 dark:text-slate-50 group-hover:text-[#2948D6] dark:group-hover:text-[#67E8F9] transition-colors">
                        {service.title}
                      </h3>
                      <ArrowUpRight
                        className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2948D6] dark:group-hover:text-[#67E8F9]"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-1 text-[13px] leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">
                      {service.summary}
                    </p>

                    {service.capabilities.length > 0 ? (
                      <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
                        {service.capabilities.slice(0, 3).join(' · ')}
                      </p>
                    ) : null}
                  </div>
                </Link>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {hasOverflow ? (
              <Link
                to="/services"
                className="inline-flex min-h-[28px] items-center gap-1.5 font-medium text-[#2948D6] dark:text-[#67E8F9] underline underline-offset-2"
              >
                Explore all {matchedServices.length} {selected} services
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ) : (
              'Need a tailored combination of engineering, cloud, and growth support?'
            )}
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
