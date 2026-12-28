import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Check,
  FileCheck2,
  Landmark,
  LifeBuoy,
  Rocket,
  ShoppingBag,
  Users,
} from 'lucide-react';
import { buildBreadcrumbSchema, SEO, SITE_URL } from '../components/common/SEO';
import { PageTransition } from '../components/animations/MotionPrimitives';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import { SectionHeading } from '../components/common/SectionHeading';
import { LinkButton } from '../components/ui/Button';
import { ENGAGEMENT_MODELS, SITE_CONFIG, SOLUTIONS_DATA, getRelatedServices } from '../data';

const SOLUTION_ICONS = [Rocket, Building2, Landmark, ShoppingBag] as const;
const MODEL_ICONS = [FileCheck2, Users, LifeBuoy] as const;

export default function SolutionsPage() {
  return (
    <PageTransition>
      <SEO
        title="Business Software Solutions"
        description="Tailored engineering packages for startups, SMBs, enterprises, and e-commerce brands—from MVP launches to cloud modernization and scale."
        canonicalPath={SITE_CONFIG.routes.solutions}
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Business Software Solutions',
            url: `${SITE_URL}${SITE_CONFIG.routes.solutions}`,
            description:
              'Technology packages tailored to startups, small and medium businesses, enterprises, and e-commerce brands.',
          },
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Solutions', path: '/solutions' },
          ]),
        ]}
      />

      <section className="border-b border-slate-200 dark:border-white/10 py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#2948D6] dark:text-[#67E8F9]">
              Business Solutions
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 dark:text-white leading-[1.1]">
              Technology packages shaped around your growth stage.
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Whether launching a first product or modernizing global enterprise operations, we assemble the exact mix of design, engineering, cloud, and growth specialists required.
            </p>
          </div>

          <div className="mt-14 divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/10 dark:border-white/10">
            {SOLUTIONS_DATA.map((solution, idx) => {
              const linkedServices = getRelatedServices(solution.includedSlugs);
              const Icon = SOLUTION_ICONS[idx % SOLUTION_ICONS.length];
              return (
                <div
                  key={solution.id}
                  className="grid grid-cols-1 gap-8 py-10 sm:py-12 lg:grid-cols-12"
                >
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 dark:border-white/12 dark:bg-white/[0.03] dark:text-slate-300">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <p className="font-mono text-xs tabular-nums text-[#2948D6] dark:text-[#67E8F9]">
                        0{idx + 1} · {solution.audience}
                      </p>
                    </div>
                    <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {solution.headline}
                    </h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400 max-w-[60ch]">
                      {solution.summary}
                    </p>
                    <div className="mt-6">
                      <LinkButton to="/get-a-quote" size="sm">
                        <span>Discuss This Track</span>
                        <ArrowRight className="h-4 w-4" />
                      </LinkButton>
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-col justify-between gap-6 border-t border-slate-200 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 dark:border-white/10">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                        Expected Outcomes
                      </p>
                      <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                        {solution.outcomes.map((outcome) => (
                          <li key={outcome} className="flex items-start gap-2.5">
                            <Check className="h-4 w-4 shrink-0 text-[#2948D6] dark:text-[#67E8F9] mt-0.5" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                        Core Services Included
                      </p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
                        {linkedServices.map((s) => (
                          <Link
                            key={s.slug}
                            to={`/services/${s.slug}`}
                            className="text-[#2948D6] dark:text-[#67E8F9] hover:underline"
                          >
                            {s.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-[#F7F9FC] py-12 sm:py-20 lg:py-24 dark:border-white/10 dark:bg-[#0B1020]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <SectionHeading
            kicker="Engagement Models"
            title="Clear structures for launching or scaling."
            description="Start with a defined milestone build, embed a weekly sprint squad, or retain us for ongoing reliability and SEO growth."
          />
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3 border-t border-slate-200 pt-8 dark:border-white/10">
            {ENGAGEMENT_MODELS.map((model, idx) => {
              const Icon = MODEL_ICONS[idx % MODEL_ICONS.length];
              return (
                <div key={model.number} className="flex flex-col">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-white/12 dark:bg-white/[0.03] dark:text-slate-300">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {model.cadence}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-slate-900 dark:text-white">
                    {model.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    Best for: {model.bestFor}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {model.description}
                  </p>
                  <ul className="mt-5 space-y-1.5 border-t border-slate-200 pt-4 text-sm text-slate-700 dark:border-white/10 dark:text-slate-300">
                    {model.included.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </PageTransition>
  );
}
