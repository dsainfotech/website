import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  Code2,
  Compass,
  Eye,
  FileCheck2,
  Globe,
  KeyRound,
  Layers,
  LifeBuoy,
  Mail,
  MapPin,
  PenTool,
  Phone,
  ShieldCheck,
  Smartphone,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import { buildBreadcrumbSchema, SEO, SITE_URL } from '../components/common/SEO';
import {
  PageTransition,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/animations/MotionPrimitives';
import { SectionHeading } from '../components/common/SectionHeading';
import { CounterNumber } from '../components/common/CounterNumber';
import { SafeImage } from '../components/common/SafeImage';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import { LinkButton } from '../components/ui/Button';
import {
  COMPANY_INFO,
  COMPANY_JOURNEY,
  COMPANY_VALUES,
  CORE_DISCIPLINES,
  ENGAGEMENT_MODELS,
  SITE_CONFIG,
  STATS_DATA,
  STUDIO_FACTS,
  STUDIO_STANDARDS,
  TEAM_SQUADS,
  TeamRoleGroup,
  getTelHref,
} from '../data';

const VALUE_ICONS = [ShieldCheck, Target, Eye, KeyRound] as const;
const DISCIPLINE_ICONS = [Layers, Smartphone, PenTool, Cloud] as const;
const MODEL_ICONS = [FileCheck2, Users, LifeBuoy] as const;

const TEAM_ICONS: Record<string, typeof Compass> = {
  'team-leadership': Compass,
  'team-fullstack': Code2,
  'team-mobile': Smartphone,
  'team-design': PenTool,
  'team-cloud': ShieldCheck,
  'team-growth': TrendingUp,
};

const TEAM_ACCENT_STYLES: Record<TeamRoleGroup['accent'], string> = {
  blue: 'bg-[#EEF2FF] text-[#2948D6] border-[#4F79FF]/20 dark:bg-[#4F79FF]/15 dark:text-[#93C5FD] dark:border-[#4F79FF]/30',
  cyan: 'bg-cyan-50 text-cyan-700 border-cyan-200/80 dark:bg-[#67E8F9]/12 dark:text-[#67E8F9] dark:border-[#67E8F9]/25',
  violet: 'bg-violet-50 text-violet-700 border-violet-200/80 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-400/25',
  slate: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-white/[0.06] dark:text-slate-200 dark:border-white/15',
};

export default function AboutPage() {
  return (
    <PageTransition>
      <SEO
        title="About Us – Software Engineering Studio & Team"
        description={`Meet ${SITE_CONFIG.name} in ${SITE_CONFIG.shortLocation}. Learn our story, mission, engineering standards, multidisciplinary team structure, and studio values.`}
        canonicalPath={SITE_CONFIG.routes.about}
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: `About ${COMPANY_INFO.name}`,
            url: `${SITE_URL}${SITE_CONFIG.routes.about}`,
            description: `Multidisciplinary software engineering and product design studio based in ${SITE_CONFIG.shortLocation} serving businesses worldwide.`,
            mainEntity: { '@id': SITE_CONFIG.schemaIds.organization },
          },
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About Us', path: '/about' },
          ]),
        ]}
      />

      {/* Hero with Studio Visual */}
      <section className="border-b border-slate-200 dark:border-white/10 py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#2948D6] dark:text-[#67E8F9]">
                About {COMPANY_INFO.name}
              </p>
              <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 dark:text-white leading-[1.1]">
                Engineering software that earns long-term trust.
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-[62ch]">
                Headquartered in {SITE_CONFIG.shortLocation}, we are a multidisciplinary engineering and product design studio partnering with founders, small businesses, and enterprises across {SITE_CONFIG.country} and worldwide. Every engagement prioritizes maintainable code, honest timelines, and measurable business value.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <LinkButton to="/get-a-quote" size="lg">
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" />
                </LinkButton>
                <LinkButton to="/portfolio" variant="secondary" size="lg">
                  View Selected Work
                </LinkButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#080D1A] dark:border-white/12">
                <SafeImage
                  src={COMPANY_INFO.heroImage}
                  alt="Abstract geometric software architecture render representing DSA Infotech engineering"
                  accent="electric"
                  fallbackTitle={`${SITE_CONFIG.name} Studio`}
                  containerClassName="aspect-[16/10] w-full"
                  className="h-full w-full object-cover"
                  width={1200}
                  height={670}
                  priority
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D1A]/90 via-[#080D1A]/25 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-xs font-medium text-[#67E8F9]">
                    {SITE_CONFIG.shortLocation}
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-white">
                    {SITE_CONFIG.legalName}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Metrics Strip */}
      <section className="border-b border-slate-200 bg-[#F7F9FC] dark:border-white/10 dark:bg-[#0B1020]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-slate-200 dark:divide-white/10 lg:divide-x">
              {STATS_DATA.map((stat, idx) => (
                <div
                  key={stat.id}
                  className={`flex flex-col gap-1 py-7 sm:py-9 ${
                    idx % 2 === 1 ? 'pl-6 sm:pl-8' : 'pr-6 sm:pr-8'
                  } ${idx > 0 ? 'lg:pl-8' : 'lg:pl-0'} ${
                    idx < STATS_DATA.length - 1 ? 'lg:pr-8' : 'lg:pr-0'
                  } ${idx >= 2 ? 'border-t border-slate-200 dark:border-white/10 lg:border-t-0' : ''}`}
                >
                  <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white tabular-nums">
                    <CounterNumber value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    {stat.label}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {stat.note}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Studio Story + Mission & Vision */}
      <section className="border-b border-slate-200 py-12 sm:py-20 lg:py-24 dark:border-white/10">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <SectionHeading
                kicker="Who We Are"
                title="Built for teams that value craft over agency noise."
              />
              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400 max-w-[60ch]">
                <p>
                  {COMPANY_INFO.name} started with a simple observation: too many businesses were forced to choose between slow, overpriced agencies and fragile shortcuts that broke the moment growth arrived.
                </p>
                <p>
                  We built a leaner, engineering-led studio around small cross-functional squads. Strategy, UI/UX design, full-stack software, mobile apps, cloud operations, and technical SEO work under one roof—so decisions happen fast and nothing gets lost between handoffs.
                </p>
                <p>
                  Today we support products ranging from on-demand delivery ecosystems and SaaS bookkeeping tools to regional news platforms, healthcare portals, and custom business automation.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-5">
              <div className="rounded-xl border border-slate-200 bg-[#F7F9FC] p-6 sm:p-7 dark:border-white/10 dark:bg-[#0B1020]">
                <p className="text-xs font-semibold text-[#2948D6] dark:text-[#67E8F9]">
                  Our Mission
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                  Make senior-grade engineering accessible and predictable.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  We remove the friction between ambitious business goals and reliable technical execution—delivering clean, scalable digital products without bloated agency bureaucracy.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#F7F9FC] p-6 sm:p-7 dark:border-white/10 dark:bg-[#0B1020]">
                <p className="text-xs font-semibold text-[#2948D6] dark:text-[#67E8F9]">
                  Our Vision
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                  Become the enduring technology partner teams return to.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Success means shipping systems that stay fast, secure, and adaptable years after launch—backed by clear documentation and relationships built on transparency.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team & Practice Squads */}
      <section
        id="team"
        className="border-b border-slate-200 bg-[#F7F9FC] py-12 sm:py-20 lg:py-24 dark:border-white/10 dark:bg-[#0B1020]"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              kicker="Our Team"
              title="Multidisciplinary squads built to ship end-to-end."
              description="Every project pairs the right specialists—architects, engineers, designers, cloud leads, and growth experts—collaborating directly with your team."
            />
            <LinkButton to="/careers" variant="secondary" size="sm" className="w-fit shrink-0">
              <span>Join the Team</span>
              <ArrowRight className="h-4 w-4" />
            </LinkButton>
          </div>

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM_SQUADS.map((member) => {
              const Icon = TEAM_ICONS[member.id] ?? Users;
              return (
                <StaggerItem key={member.id}>
                  <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300 dark:border-white/10 dark:bg-[#080D1A] dark:hover:border-white/25">
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${TEAM_ACCENT_STYLES[member.accent]}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                        {member.department}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
                      {member.role}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {member.summary}
                    </p>

                    <p className="mt-auto border-t border-slate-100 pt-4 text-xs text-slate-600 dark:border-white/10 dark:text-slate-400">
                      {member.skills.join(' · ')}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          <div className="mt-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:bg-[#080D1A]">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Want to collaborate with our engineers or build your career with {COMPANY_INFO.name}?
            </p>
            <div className="flex flex-wrap items-center gap-5 shrink-0">
              <Link
                to="/careers"
                className="inline-flex min-h-[32px] items-center gap-1.5 text-sm font-medium text-[#2948D6] underline underline-offset-2 dark:text-[#67E8F9]"
              >
                View open roles
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[32px] items-center gap-1.5 text-sm font-medium text-slate-800 hover:text-[#2948D6] dark:text-slate-200 dark:hover:text-[#67E8F9]"
              >
                <span>Talk to our team</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Standards & Working Culture */}
      <section className="border-b border-slate-200 py-12 sm:py-20 lg:py-24 dark:border-white/10">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <SectionHeading
            kicker="How We Operate"
            title="Consistent engineering standards on every project."
            description="Predictable delivery comes from clear habits practiced across design, development, QA, and launch."
          />

          <div className="mt-10 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#0B1020]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {STUDIO_STANDARDS.map((item, idx) => {
                const isLastMobile = idx === STUDIO_STANDARDS.length - 1;
                const isLastRowMd = idx >= STUDIO_STANDARDS.length - 2;
                const isLastRowLg = idx >= STUDIO_STANDARDS.length - 3;

                return (
                  <div
                    key={item.title}
                    className={`flex items-start gap-3.5 p-5 sm:p-6 border-slate-200 dark:border-white/10 ${
                      isLastMobile ? '' : 'border-b'
                    } ${isLastRowMd ? 'md:border-b-0' : 'md:border-b'} ${
                      isLastRowLg ? 'lg:border-b-0' : 'lg:border-b'
                    } ${idx % 2 === 0 ? 'md:border-r lg:border-r-0' : ''} ${
                      idx % 3 !== 2 ? 'lg:border-r' : ''
                    }`}
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#2948D6] dark:text-[#67E8F9]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-12 sm:py-20 lg:py-24 border-b border-slate-200 bg-[#F7F9FC] dark:border-white/10 dark:bg-[#0B1020]">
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
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-white/12 dark:bg-white/[0.03] dark:text-slate-300">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs tabular-nums text-[#2948D6] dark:text-[#67E8F9]">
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
      <section className="py-12 sm:py-20 lg:py-24 border-b border-slate-200 dark:border-white/10">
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
                <p className="font-mono text-xs font-semibold text-[#2948D6] dark:text-[#67E8F9]">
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
      <section className="py-12 sm:py-20 lg:py-24 border-b border-slate-200 bg-[#F7F9FC] dark:border-white/10 dark:bg-[#0B1020]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              kicker="Engineering Disciplines"
              title="Dedicated craft across every layer of the stack."
              description="Small, senior-led squads covering full-stack software, mobile apps, interface design, and cloud reliability."
            />
            <LinkButton to="/services" variant="secondary" size="sm" className="w-fit shrink-0">
              Explore All Services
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
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-white/12 dark:bg-white/[0.03] dark:text-slate-300">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#2948D6] dark:text-[#67E8F9]">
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
      <section className="py-12 sm:py-20 lg:py-24 border-b border-slate-200 dark:border-white/10">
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
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 dark:border-white/12 dark:bg-white/[0.03] dark:text-slate-300">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="text-xs text-slate-600 dark:text-slate-400">
                      {model.cadence}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-slate-900 dark:text-white">
                    {model.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400">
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

      {/* Studio Facts & Location */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#F7F9FC] dark:bg-[#0B1020]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                kicker="Studio Details"
                title="Rooted in Nepal, collaborating worldwide."
                description="Partnering with startups, growing businesses, and organizations across Nepal and beyond."
              />
              <div className="mt-6 flex flex-col gap-2 text-sm text-slate-700 dark:text-slate-300">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex min-h-[32px] w-fit items-center gap-2.5 hover:text-[#2948D6] dark:hover:text-[#67E8F9]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
                <a
                  href={getTelHref(COMPANY_INFO.phone)}
                  className="inline-flex min-h-[32px] w-fit items-center gap-2.5 tabular-nums hover:text-[#2948D6] dark:hover:text-[#67E8F9]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
                <p className="inline-flex min-h-[32px] items-center gap-2.5 text-slate-600 dark:text-slate-400">
                  <MapPin className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                  <span>{COMPANY_INFO.address}</span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {STUDIO_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#080D1A]"
                >
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
                    <Globe className="h-3.5 w-3.5 text-[#2948D6] dark:text-[#67E8F9]" aria-hidden="true" />
                    <span>{fact.label}</span>
                  </div>
                  <p className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-white">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </PageTransition>
  );
}
