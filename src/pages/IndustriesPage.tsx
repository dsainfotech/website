import { Check } from 'lucide-react';
import { buildBreadcrumbSchema, SEO, SITE_URL } from '../components/common/SEO';
import { PageTransition, StaggerContainer, StaggerItem } from '../components/animations/MotionPrimitives';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import { INDUSTRIES_DATA, SITE_CONFIG, SITE_METRICS } from '../data';
import { getLucideIcon } from '../utils/iconMap';

export default function IndustriesPage() {
  const industries = INDUSTRIES_DATA;
  return (
    <PageTransition>
      <SEO
        title={`Industries We Serve – ${SITE_METRICS.industryCount} Sectors`}
        description="Custom software, apps, and web platforms built for healthcare, education, e-commerce, finance, legal, hospitality, logistics, and startups."
        canonicalPath={SITE_CONFIG.routes.industries}
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Industries We Serve',
            url: `${SITE_URL}${SITE_CONFIG.routes.industries}`,
            description:
              `Software engineering, web, mobile, and cloud expertise across ${SITE_METRICS.industryCount} commercial sectors.`,
          },
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Industries', path: '/industries' },
          ]),
        ]}
      />

      <section className="border-b border-slate-200 dark:border-white/10 py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#4169FF] dark:text-[#22D3EE]">
              Industries We Serve
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 dark:text-white leading-[1.1]">
              Practical engineering informed by sector realities.
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Every vertical carries distinct user expectations, operational workflows, and reliability standards. We bring pragmatic architecture across {SITE_METRICS.industryCount} key sectors.
            </p>
          </div>

          <StaggerContainer className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => {
              const Icon = getLucideIcon(industry.iconName);
              return (
                <StaggerItem key={industry.id}>
                  <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-white/10 dark:bg-[#0B1020]">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#4169FF] dark:bg-[#4169FF]/15 dark:text-[#22D3EE]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h2 className="mt-5 font-display text-xl font-semibold text-slate-900 dark:text-white">
                      {industry.name}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {industry.description}
                    </p>
                    <ul className="mt-5 pt-5 border-t border-slate-100 dark:border-white/10 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                      {industry.keySolutions.map((sol) => (
                        <li key={sol} className="flex items-start gap-2">
                          <Check className="h-4 w-4 shrink-0 text-[#4169FF] dark:text-[#22D3EE] mt-0.5" />
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      <FinalCtaSection />
    </PageTransition>
  );
}
