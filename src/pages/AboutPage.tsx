import {
  ArrowRight,
  Cloud,
  Eye,
  FileCheck2,
  KeyRound,
  Layers,
  LifeBuoy,
  PenTool,
  ShieldCheck,
  Smartphone,
  Target,
  Users,
} from 'lucide-react';
import { buildBreadcrumbSchema, SEO, SITE_URL } from '../components/common/SEO';
import { PageTransition, StaggerContainer, StaggerItem } from '../components/animations/MotionPrimitives';
import { SectionHeading } from '../components/common/SectionHeading';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import { LinkButton } from '../components/ui/Button';
import {
  COMPANY_INFO,
  COMPANY_JOURNEY,
  COMPANY_VALUES,
  CORE_DISCIPLINES,
  ENGAGEMENT_MODELS,
  SITE_CONFIG,
} from '../data';

const VALUE_ICONS = [ShieldCheck, Target, Eye, KeyRound] as const;
const DISCIPLINE_ICONS = [Layers, Smartphone, PenTool, Cloud] as const;
const MODEL_ICONS = [FileCheck2, Users, LifeBuoy] as const;

export default function AboutPage() {
  return (
    <PageTransition>
      <SEO
        title="About Us – Software Engineering Studio"
        description={`Meet ${SITE_CONFIG.name} in ${SITE_CONFIG.shortLocation}. Learn our mission, engineering values, studio journey, and core disciplines across web, mobile, and cloud.`}
        canonicalPath={SITE_CONFIG.routes.about}
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: `About ${COMPANY_INFO.name}`,
            url: `${SITE_URL}${SITE_CONFIG.routes.about}`,
            description:
              `Multidisciplinary software engineering and product design studio based in ${SITE_CONFIG.shortLocation} serving businesses worldwide.`,
            mainEntity: { '@id': SITE_CONFIG.schemaIds.organization },
          },
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About Us', path: '/about' },
          ]),
        ]}
      />

      {/* Hero */}
      <section className="border-b border-slate-200 dark:border-white/10 py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#4169FF] dark:text-[#22D3EE]">
              About {COMPANY_INFO.name}
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 dark:text-white leading-[1.1]">
              Engineering software that earns long-term trust.
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-[64ch]">
              Headquartered in {SITE_CONFIG.shortLocation}, we are a multidisciplinary engineering and product design partner working with founders, small businesses, and enterprises across {SITE_CONFIG.country} and worldwide. Every engagement prioritizes maintainable code, honest timelines, and measurable business value.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <LinkButton to="/get-a-quote" size="lg">
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" />
              </LinkButton>
              <LinkButton to="/services" variant="secondary" size="lg">
                Explore Capabilities
              </LinkButton>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-12 sm:py-20 lg:py-24 border-b border-slate-200 bg-[#F7F9FC] dark:border-white/10 dark:bg-[#0B1020]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 grid grid-cols-1 gap-6 sm:gap-10 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-[#080D1A]">
            <p className="text-sm font-medium text-[#4169FF] dark:text-[#22D3EE]">Our Mission</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
              Make senior-grade engineering accessible and predictable.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
              We eliminate the friction between ambitious business goals and reliable technical execution—delivering clean, scalable digital products without bloated agency bureaucracy.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-[#080D1A]">
            <p className="text-sm font-medium text-[#4169FF] dark:text-[#22D3EE]">Our Vision</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
              Become the enduring technology partner teams return to.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
              Success means shipping systems that stay fast, secure, and adaptable years after launch—backed by clear documentation and relationships built on transparency.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-12 sm:py-20 lg:py-24 border-b border-slate-200 dark:border-white/10">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <SectionHeading
            kicker="Core Values"
            title="Principles that guide every architecture and design call."
          />
          <StaggerContainer className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY_VALUES.map((val, idx) => {
              const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
              return (
                <StaggerItem key={val.title}>
                  <div className="border-t border-slate-300 dark:border-white/15 pt-5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 dark:border-white/12 dark:bg-white/[0.03] dark:text-slate-300">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs tabular-nums text-[#4169FF] dark:text-[#22D3EE]">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {val.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Journey */}
      <section className="py-12 sm:py-20 lg:py-24 border-b border-slate-200 bg-[#F7F9FC] dark:border-white/10 dark:bg-[#0B1020]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <SectionHeading
            kicker="Our Journey"
            title="Evolving from focused web builds into full-lifecycle delivery."
          />
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY_JOURNEY.map((step) => (
              <div
                key={step.year}
                className="border-t border-slate-300 pt-5 dark:border-white/15"
              >
                <p className="font-mono text-xs font-semibold text-[#4169FF] dark:text-[#22D3EE]">
                  {step.year}
                </p>
                <h3 className="mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Disciplines */}
      <section className="py-12 sm:py-20 lg:py-24 border-b border-slate-200 dark:border-white/10">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              kicker="Engineering Disciplines"
              title="Dedicated craft across every layer of the stack."
              description="Small, senior-led squads covering full-stack software, mobile apps, interface design, and cloud reliability."
            />
            <LinkButton to="/careers" variant="secondary" size="sm" className="w-fit shrink-0">
              View Open Roles
            </LinkButton>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_DISCIPLINES.map((discipline, idx) => {
              const Icon = DISCIPLINE_ICONS[idx % DISCIPLINE_ICONS.length];
              return (
                <div
                  key={discipline.number}
                  className="border-t border-slate-300 pt-5 dark:border-white/15"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 dark:border-white/12 dark:bg-white/[0.03] dark:text-slate-300">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#4169FF] dark:text-[#22D3EE]">
                      {discipline.number}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {discipline.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {discipline.focus}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-12 sm:py-20 lg:py-24 bg-[#F7F9FC] dark:bg-[#0B1020]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <SectionHeading
            kicker="How We Engage"
            title="Flexible collaboration built around your roadmap."
            description="Choose the engagement structure that fits your stage—every option includes direct engineer access and full ownership."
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
