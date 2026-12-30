import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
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
  getTelHref,
} from '../data';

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

      {/* Hero with Editorial Studio Photography */}
      <section className="border-b border-slate-200 dark:border-white/[0.08] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6 lg:pt-4">
              <p className="text-xs font-medium tracking-[0.06em] uppercase text-[#2948D6] dark:text-[#67E8F9]">
                About {COMPANY_INFO.name}
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.15rem,4vw,3.5rem)] font-semibold tracking-[-0.03em] text-slate-950 dark:text-white leading-[1.08] text-balance">
                Engineering software that earns long-term trust.
              </h1>
              <p className="mt-6 text-base sm:text-[17px] leading-[1.68] text-slate-600 dark:text-slate-300 max-w-[54ch]">
                Headquartered in {SITE_CONFIG.shortLocation}, we are a multidisciplinary engineering and product design studio partnering with founders, small businesses, and enterprises across {SITE_CONFIG.country} and worldwide. Every engagement prioritizes maintainable code, honest timelines, and measurable business value.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <LinkButton to="/get-a-quote" size="lg">
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" />
                </LinkButton>
                <LinkButton to="/portfolio" variant="secondary" size="lg">
                  View Selected Work
                </LinkButton>
              </div>
            </div>

            <figure className="lg:col-span-6">
              <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-100 dark:border-white/[0.08] dark:bg-[#0B1020]">
                <SafeImage
                  src={COMPANY_INFO.aboutImage}
                  alt="DSA Infotech daylight studio collaboration table surrounded by tall windows and concrete walls"
                  accent="electric"
                  fallbackTitle={`${SITE_CONFIG.name} Studio`}
                  containerClassName="aspect-[16/9] w-full"
                  className="h-full w-full object-cover"
                  width={1280}
                  height={714}
                  priority
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
                <span>{SITE_CONFIG.legalName}</span>
                <span>{SITE_CONFIG.shortLocation}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Studio Metrics Strip */}
      <section className="border-b border-slate-200 dark:border-white/[0.08]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Reveal>
            <dl className="grid grid-cols-2 lg:grid-cols-4 divide-slate-200 dark:divide-white/[0.08] lg:divide-x">
              {STATS_DATA.map((stat, idx) => (
                <div
                  key={stat.id}
                  className={`flex flex-col gap-1.5 py-8 sm:py-10 ${
                    idx % 2 === 1 ? 'pl-6 sm:pl-8' : 'pr-6 sm:pr-8'
                  } ${idx > 0 ? 'lg:pl-8' : 'lg:pl-0'} ${
                    idx < STATS_DATA.length - 1 ? 'lg:pr-8' : 'lg:pr-0'
                  } ${idx >= 2 ? 'border-t border-slate-200 dark:border-white/[0.08] lg:border-t-0' : ''}`}
                >
                  <dt className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    <span className="block">{stat.label}</span>
                    <span className="mt-0.5 block text-xs font-normal text-slate-600 dark:text-slate-400">
                      {stat.note}
                    </span>
                  </dt>
                  <dd className="order-first font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-slate-950 dark:text-white tabular-nums">
                    <CounterNumber value={stat.value} suffix={stat.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Studio Story + Mission & Vision */}
      <section className="border-b border-slate-200 py-16 sm:py-24 dark:border-white/[0.08]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionHeading
                kicker="Who We Are"
                title="Built for teams that value craft over agency noise."
              />
              <div className="mt-6 space-y-4 text-[15px] leading-[1.7] text-slate-600 dark:text-slate-400 max-w-[58ch]">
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

            <div className="lg:col-span-6 divide-y divide-slate-200 border-t border-slate-200 dark:divide-white/[0.08] dark:border-white/[0.08] lg:border-t-0">
              <div className="pt-8 pb-8 lg:pt-2">
                <p className="text-xs font-medium tracking-[0.06em] uppercase text-[#2948D6] dark:text-[#67E8F9]">
                  Our Mission
                </p>
                <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-slate-950 dark:text-white">
                  Make senior-grade engineering accessible and predictable.
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
                  We remove the friction between ambitious business goals and reliable technical execution—delivering clean, scalable digital products without bloated agency bureaucracy.
                </p>
              </div>

              <div className="pt-8">
                <p className="text-xs font-medium tracking-[0.06em] uppercase text-[#2948D6] dark:text-[#67E8F9]">
                  Our Vision
                </p>
                <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-slate-950 dark:text-white">
                  Become the enduring technology partner teams return to.
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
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
        className="border-b border-slate-200 bg-[#F6F8FB] py-16 sm:py-24 dark:border-white/[0.08] dark:bg-[#0B1020]"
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

          <StaggerContainer className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM_SQUADS.map((member, idx) => (
              <StaggerItem key={member.id}>
                <div className="flex h-full flex-col border-t border-slate-300 pt-6 dark:border-white/15">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {member.department}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-[#2948D6] dark:text-[#67E8F9]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-slate-950 dark:text-white">
                    {member.role}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {member.summary}
                  </p>

                  <p className="mt-auto pt-5 text-xs text-slate-500 dark:text-slate-400">
                    {member.skills.join(' · ')}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between dark:border-white/[0.08]">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Want to collaborate with our engineers or build your career with {COMPANY_INFO.name}?
            </p>
            <div className="flex flex-wrap items-center gap-6 shrink-0">
              <Link
                to="/careers"
                className="inline-flex min-h-[32px] items-center gap-1.5 text-sm font-medium text-[#2948D6] underline underline-offset-4 decoration-[#2948D6]/40 hover:decoration-[#2948D6] dark:text-[#67E8F9] dark:decoration-[#67E8F9]/40"
              >
                View open roles
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[32px] items-center gap-1.5 text-sm font-medium text-slate-900 hover:text-[#2948D6] dark:text-slate-200 dark:hover:text-[#67E8F9]"
              >
                <span>Talk to our team</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Standards */}
      <section className="border-b border-slate-200 py-16 sm:py-24 dark:border-white/[0.08]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
              <SectionHeading
                kicker="How We Operate"
                title="Consistent engineering standards on every project."
                description="Predictable delivery comes from clear habits practiced across design, development, QA, and launch."
              />
            </div>

            <div className="lg:col-span-8 divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/[0.08] dark:border-white/[0.08]">
              {STUDIO_STANDARDS.map((item, idx) => (
                <div
                  key={item.title}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="font-mono text-xs tabular-nums text-[#2948D6] dark:text-[#67E8F9] sm:col-span-2 sm:pt-1">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-slate-950 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-24 border-b border-slate-200 bg-[#F6F8FB] dark:border-white/[0.08] dark:bg-[#0B1020]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <SectionHeading
            kicker="Core Values"
            title="Principles that guide every architecture and design call."
          />
          <StaggerContainer className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY_VALUES.map((val, idx) => (
              <StaggerItem key={val.title}>
                <div className="border-t border-slate-300 dark:border-white/15 pt-5">
                  <span className="font-mono text-xs tabular-nums text-[#2948D6] dark:text-[#67E8F9]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold tracking-[-0.02em] text-slate-950 dark:text-white">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {val.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Journey */}
      <section className="py-16 sm:py-24 border-b border-slate-200 dark:border-white/[0.08]">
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
                <p className="font-mono text-xs font-medium text-[#2948D6] dark:text-[#67E8F9] tabular-nums">
                  {step.year}
                </p>
                <h3 className="mt-3 font-display text-lg font-semibold tracking-[-0.02em] text-slate-950 dark:text-white">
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
      <section className="py-16 sm:py-24 border-b border-slate-200 bg-[#F6F8FB] dark:border-white/[0.08] dark:bg-[#0B1020]">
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
            {CORE_DISCIPLINES.map((discipline) => (
              <div
                key={discipline.number}
                className="border-t border-slate-300 pt-5 dark:border-white/15"
              >
                <span className="font-mono text-xs tabular-nums text-[#2948D6] dark:text-[#67E8F9]">
                  {discipline.number}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold tracking-[-0.02em] text-slate-950 dark:text-white">
                  {discipline.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {discipline.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-16 sm:py-24 border-b border-slate-200 dark:border-white/[0.08]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <SectionHeading
            kicker="How We Engage"
            title="Flexible collaboration built around your roadmap."
            description="Choose the engagement structure that fits your stage—every option includes direct engineer access and full ownership."
          />
          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3 border-t border-slate-200 pt-8 dark:border-white/[0.08]">
            {ENGAGEMENT_MODELS.map((model) => (
              <div key={model.number} className="flex flex-col">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-xs tabular-nums text-[#2948D6] dark:text-[#67E8F9]">
                    {model.number}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {model.cadence}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-slate-950 dark:text-white">
                  {model.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Best for: {model.bestFor}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {model.description}
                </p>
                <ul className="mt-5 space-y-1.5 border-t border-slate-200 pt-4 text-sm text-slate-700 dark:border-white/[0.08] dark:text-slate-300">
                  {model.included.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Facts & Location */}
      <section className="py-16 sm:py-20 bg-[#F6F8FB] dark:bg-[#0B1020]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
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

            <dl className="lg:col-span-7 grid grid-cols-1 gap-x-8 sm:grid-cols-2 divide-y divide-slate-200 border-t border-slate-200 sm:border-t-0 sm:divide-y-0 dark:divide-white/[0.08] dark:border-white/[0.08]">
              {STUDIO_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="py-5 sm:border-t sm:border-slate-200 dark:sm:border-white/[0.08]"
                >
                  <dt className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 font-display text-base font-semibold tracking-[-0.015em] text-slate-950 dark:text-white">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </PageTransition>
  );
}
