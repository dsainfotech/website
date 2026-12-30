import { useState } from 'react';
import { buildBreadcrumbSchema, SEO, SITE_URL } from '../components/common/SEO';
import { PageTransition, StaggerContainer, StaggerItem } from '../components/animations/MotionPrimitives';
import { ServiceCard } from '../components/cards/ServiceCard';
import { TechStackSection } from '../components/sections/TechStackSection';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import { SERVICE_CATEGORIES, SERVICES_DATA, SITE_CONFIG, SITE_METRICS } from '../data';

export default function ServicesPage() {
  const services = SERVICES_DATA;
  const [filter, setFilter] = useState<string>('All');

  const filtered =
    filter === 'All' ? services : services.filter((item) => item.category === filter);

  return (
    <PageTransition>
      <SEO
        title="IT Services & Software Development"
        description={`Explore ${SITE_METRICS.serviceCount} software and IT services at ${SITE_CONFIG.name}: web and mobile apps, SaaS, CRM, SEO, UI/UX design, cloud, DevOps, cybersecurity, and AI.`}
        canonicalPath={SITE_CONFIG.routes.services}
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'IT Services & Software Development',
            url: `${SITE_URL}${SITE_CONFIG.routes.services}`,
            description:
              `Complete directory of ${SITE_METRICS.serviceCount} software engineering, design, cloud, growth, and consulting services offered by ${SITE_CONFIG.name}.`,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Services Directory',
            itemListElement: services.map((service, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: service.title,
              url: `${SITE_URL}/services/${service.slug}`,
            })),
          },
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
        ]}
      />

      <section className="border-b border-slate-200 dark:border-white/[0.08] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.06em] uppercase text-[#2948D6] dark:text-[#67E8F9]">
              All Capabilities
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.15rem,4vw,3.5rem)] font-semibold tracking-[-0.03em] text-slate-950 dark:text-white leading-[1.08] text-balance">
              End-to-end IT solutions engineered to work together.
            </h1>
            <p className="mt-6 text-base sm:text-[17px] leading-[1.68] text-slate-600 dark:text-slate-300 max-w-[58ch]">
              Select a service area below to inspect deliverables, technical approach, related capabilities, and frequently asked questions.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter services"
            className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-slate-200 dark:border-white/[0.08]"
          >
            {['All', ...SERVICE_CATEGORIES].map((cat) => {
              const count =
                cat === 'All'
                  ? services.length
                  : services.filter((s) => s.category === cat).length;
              const active = filter === cat;
              const catSlug = cat.toLowerCase().replace(/[^a-z0-9]+/g, '-');
              return (
                <button
                  key={cat}
                  id={`services-tab-${catSlug}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="services-tabpanel"
                  onClick={() => setFilter(cat)}
                  className={`relative -mb-px min-h-[40px] border-b-2 pb-3 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'border-[#2948D6] text-slate-950 dark:border-[#67E8F9] dark:text-white'
                      : 'border-transparent text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  <span>{cat === 'All' ? 'All Services' : cat}</span>
                  <span className="ml-1.5 font-mono text-[11px] tabular-nums text-slate-600 dark:text-slate-400">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id="services-tabpanel"
            role="tabpanel"
            aria-labelledby={`services-tab-${filter.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
          >
          <StaggerContainer
            key={filter}
            className="mt-12 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((service, idx) => (
              <StaggerItem key={service.slug}>
                <ServiceCard service={service} index={idx} />
              </StaggerItem>
            ))}
          </StaggerContainer>
          </div>
        </div>
      </section>

      <TechStackSection variant="grid" showSolutionsLink={false} className="bg-[#F6F8FB] dark:bg-[#080D1A]" />

      <FinalCtaSection />
    </PageTransition>
  );
}
