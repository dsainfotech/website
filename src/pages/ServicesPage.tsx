import { useState } from 'react';
import { buildBreadcrumbSchema, SEO, SITE_URL } from '../components/common/SEO';
import { PageTransition, StaggerContainer, StaggerItem } from '../components/animations/MotionPrimitives';
import { ServiceCard } from '../components/cards/ServiceCard';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import { SERVICE_CATEGORIES, SITE_CONFIG, SITE_METRICS } from '../data';
import { useGetServicesQuery } from '../services/servicesApi';

export default function ServicesPage() {
  const { data: services = [], isLoading } = useGetServicesQuery();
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

      <section className="border-b border-slate-200 dark:border-white/10 py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#4169FF] dark:text-[#22D3EE]">
              All Capabilities
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 dark:text-white leading-[1.1]">
              End-to-end IT solutions engineered to work together.
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Select a service area below to inspect deliverables, technical approach, related capabilities, and frequently asked questions.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter services"
            className="mt-10 flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-[#0B1020] w-fit"
          >
            {['All', ...SERVICE_CATEGORIES].map((cat) => {
              const count =
                cat === 'All'
                  ? services.length
                  : services.filter((s) => s.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  onClick={() => setFilter(cat)}
                  className={`min-h-[36px] rounded-md px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    filter === cat
                      ? 'bg-white text-slate-950 shadow-sm dark:bg-[#4169FF] dark:text-white'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  <span>{cat === 'All' ? 'All Services' : cat}</span>
                  <span className="ml-1.5 font-mono text-[11px] tabular-nums opacity-70">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {isLoading ? (
            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="h-56 rounded-xl bg-slate-100 dark:bg-[#0B1020]" />
              ))}
            </div>
          ) : (
            <StaggerContainer
              key={filter}
              className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((service, idx) => (
                <StaggerItem key={service.slug}>
                  <ServiceCard service={service} index={idx} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          )}
        </div>
      </section>

      <FinalCtaSection />
    </PageTransition>
  );
}
