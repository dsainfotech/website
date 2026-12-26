import { useSearchParams } from 'react-router-dom';
import { Check, FileText, Search, Video } from 'lucide-react';
import { buildBreadcrumbSchema, SEO, SITE_URL } from '../components/common/SEO';
import { PageTransition } from '../components/animations/MotionPrimitives';
import { QuoteForm } from '../components/forms/QuoteForm';
import { SITE_CONFIG } from '../data';

const NEXT_STEPS = [
  {
    step: '01',
    icon: Search,
    title: 'Initial Review',
    description: 'An architect reviews your goals, integrations, and timeline constraints.',
  },
  {
    step: '02',
    icon: Video,
    title: 'Discovery Call',
    description: 'We meet to clarify priorities, user journeys, and potential trade-offs.',
  },
  {
    step: '03',
    icon: FileText,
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

      <section className="py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#4169FF] dark:text-[#22D3EE]">
              Start Your Project
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 dark:text-white leading-[1.1]">
              Tell us what you&apos;re building.
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Share your project scope, target timeline, and preferred contact method. Every inquiry receives a thoughtful technical response.
            </p>
          </div>

          <div className="mt-10 sm:mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-white/10 dark:bg-[#0B1020]">
              <QuoteForm initialService={preselectedService} />
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-[#F7F9FC] p-6 sm:p-7 dark:border-white/10 dark:bg-[#0B1020]">
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  What happens next
                </h2>
                <div className="mt-6 space-y-5">
                  {NEXT_STEPS.map((item) => {
                    const StepIcon = item.icon;
                    return (
                      <div key={item.step} className="flex gap-3.5">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-white/12 dark:bg-white/[0.03] dark:text-slate-300 mt-0.5">
                          <StepIcon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                            {item.step}. {item.title}
                          </p>
                          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-white/10 dark:bg-[#0B1020]">
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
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
                      <Check className="h-4 w-4 shrink-0 text-[#4169FF] dark:text-[#22D3EE] mt-0.5" />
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
