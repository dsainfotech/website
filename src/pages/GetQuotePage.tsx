import { useSearchParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import { buildBreadcrumbSchema, SEO, SITE_URL } from '../components/common/SEO';
import { PageTransition } from '../components/animations/MotionPrimitives';
import { QuoteForm } from '../components/forms/QuoteForm';
import { SITE_CONFIG } from '../data';

const NEXT_STEPS = [
  {
    step: '01',
    title: 'Initial Review',
    description: 'An architect reviews your goals, integrations, and timeline constraints.',
  },
  {
    step: '02',
    title: 'Discovery Call',
    description: 'We meet to clarify priorities, user journeys, and potential trade-offs.',
  },
  {
    step: '03',
    title: 'Tailored Proposal',
    description: 'Receive a clear written roadmap, milestone plan, and transparent estimate.',
  },
];

export default function GetQuotePage() {
  const [params] = useSearchParams();
  const preselectedService = params.get('service') ?? undefined;

  return (
    <PageTransition>
      <SEO
        title="Request a Project Quote"
        description="Share your scope, timeline, and budget to receive a clear engineering roadmap and estimate for your website, app, SaaS, or custom software."
        canonicalPath={SITE_CONFIG.routes.quote}
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Request a Project Quote',
            url: `${SITE_URL}${SITE_CONFIG.routes.quote}`,
            description:
              `Structured project inquiry and quote request form for ${SITE_CONFIG.name} software engineering and IT services.`,
          },
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Get a Quote', path: '/get-a-quote' },
          ]),
        ]}
      />

      <section className="py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.06em] uppercase text-[#2948D6] dark:text-[#67E8F9]">
              Start Your Project
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.15rem,4vw,3.5rem)] font-semibold tracking-[-0.03em] text-slate-950 dark:text-white leading-[1.08] text-balance">
              Tell us what you&apos;re building.
            </h1>
            <p className="mt-5 text-base sm:text-[17px] leading-[1.68] text-slate-600 dark:text-slate-300">
              Share your project scope, target timeline, and preferred contact method. Every inquiry receives a thoughtful technical response.
            </p>
          </div>

          <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-12 border-t border-slate-200 pt-10 lg:grid-cols-12 lg:gap-16 dark:border-white/[0.08]">
            <div className="lg:col-span-8">
              <QuoteForm initialService={preselectedService} />
            </div>

            <div className="lg:col-span-4 space-y-10 border-t border-slate-200 pt-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10 dark:border-white/[0.08]">
              <div>
                <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-slate-950 dark:text-white">
                  What happens next
                </h2>
                <div className="mt-6 space-y-6">
                  {NEXT_STEPS.map((item) => (
                    <div key={item.step} className="flex gap-4">
                      <span className="font-mono text-xs tabular-nums text-[#2948D6] dark:text-[#67E8F9] pt-1 shrink-0">
                        {item.step}
                      </span>
                      <div>
                        <p className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                          {item.title}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-200 pt-8 dark:border-white/[0.08]">
                <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-slate-950 dark:text-white">
                  Included with every inquiry
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                  {[
                    'Confidential handling of your brief',
                    'Honest architecture recommendations',
                    'Clear phased scope options',
                    'Zero-obligation consultation',
                  ].map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-[#2948D6] dark:text-[#67E8F9] mt-0.5" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
