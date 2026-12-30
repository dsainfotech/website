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
  const hasOverflow = !isAll && matchedServices.length > MAX_HOME_SERVICES;

  return (
    <section className="border-b border-slate-200 bg-[#F6F8FB] py-16 sm:py-24 dark:border-white/[0.08] dark:bg-[#0B1020]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              kicker="Capabilities"
              title="Full-spectrum engineering under one roof."
              description="Focused web, mobile, SaaS, design, and cloud practices built to launch cleanly and stay maintainable."
            />

            {/* Clean Typographic Practice Filter */}
            <nav
              aria-label="Filter services by practice area"
              className="mt-8 flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0"
            >
              {(['All', ...SERVICE_CATEGORIES] as CategoryFilter[]).map((cat) => {
                const active = selected === cat;
                const label = cat === 'All' ? `Featured (${SITE_METRICS.serviceCount})` : cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelected(cat)}
                    className={`flex min-h-[38px] shrink-0 items-center justify-between gap-4 border-b lg:border-b-0 lg:border-l-2 px-3 py-1.5 text-left text-[13px] sm:text-sm whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F79FF] ${
                      active
                        ? 'border-[#2948D6] font-semibold text-slate-950 dark:border-[#67E8F9] dark:text-white'
                        : 'border-transparent font-normal text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    <span>{label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <LinkButton to="/get-a-quote" size="sm">
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" />
              </LinkButton>
              <Link
                to="/services"
                className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-slate-800 underline decoration-slate-300 underline-offset-[6px] transition-colors hover:text-[#2948D6] hover:decoration-[#2948D6] dark:text-slate-200 dark:decoration-white/25 dark:hover:text-[#67E8F9] dark:hover:decoration-[#67E8F9]"
              >
                All {SITE_METRICS.serviceCount} services
              </Link>
            </div>
          </div>

          {/* Right Open Numbered Service List */}
          <div className="lg:col-span-7">
            <motion.div
              key={selected}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: EASE_SETTLE }}
              className="divide-y divide-slate-200/90 border-y border-slate-200/90 dark:divide-white/[0.08] dark:border-white/[0.08]"
            >
              {visibleServices.map((service, idx) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="group grid grid-cols-12 items-start gap-4 py-6 transition-colors duration-150 sm:gap-6"
                >
                  <span className="col-span-2 sm:col-span-1 pt-0.5 font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>

                  <div className="col-span-9 sm:col-span-10 min-w-0">
                    <h3 className="font-display text-lg sm:text-[19px] font-semibold tracking-[-0.02em] text-slate-950 transition-colors group-hover:text-[#2948D6] dark:text-slate-50 dark:group-hover:text-[#67E8F9]">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-[1.6] text-slate-600 dark:text-slate-400 max-w-[54ch]">
                      {service.summary}
                    </p>
                    {service.capabilities.length > 0 ? (
                      <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-400">
                        {service.capabilities.slice(0, 3).join(' · ')}
                      </p>
                    ) : null}
                  </div>

                  <div className="col-span-1 flex justify-end pt-1">
                    <ArrowUpRight
                      className="h-4 w-4 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2948D6] dark:text-slate-500 dark:group-hover:text-[#67E8F9]"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </motion.div>

            {hasOverflow ? (
              <div className="mt-5 flex justify-end">
                <Link
                  to="/services"
                  className="inline-flex min-h-[32px] items-center gap-1.5 text-sm font-medium text-[#2948D6] dark:text-[#67E8F9] underline underline-offset-4"
                >
                  Explore all {matchedServices.length} {selected} services
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
