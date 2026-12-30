import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { buildBreadcrumbSchema, SEO, SITE_URL } from '../components/common/SEO';
import { PageTransition, Reveal } from '../components/animations/MotionPrimitives';
import { SectionHeading } from '../components/common/SectionHeading';
import { Accordion } from '../components/ui/Accordion';
import { LinkButton } from '../components/ui/Button';
import { ServiceCard } from '../components/cards/ServiceCard';
import { ProjectCard } from '../components/cards/ProjectCard';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import { DomainsForSaleSection } from '../components/sections/DomainsForSaleSection';
import { TechIcon } from '../components/common/TechIcon';
import {
  CONTACT_DETAILS,
  PROJECTS_DATA,
  SERVICE_RELATED_PROJECTS,
  SERVICE_SEO_TITLES,
  SITE_CONFIG,
  buildAreaServedSchema,
  getRelatedServices,
  getServiceBySlug,
} from '../data';
import { getLucideIcon } from '../utils/iconMap';

export default function ServiceDetailsPage() {
  const { slug = '' } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) {
    return (
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-28 text-center">
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
          Service not found
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400">
          The service page you requested is unavailable. Explore our full capabilities directory.
        </p>
        <div className="mt-8">
          <LinkButton to="/services">View All Services</LinkButton>
        </div>
      </div>
    );
  }

  const Icon = getLucideIcon(service.iconName);
  const related = getRelatedServices(service.relatedSlugs);
  const relatedProjectSlugs = SERVICE_RELATED_PROJECTS[service.slug] ?? [];
  const relatedProjects = relatedProjectSlugs
    .map((projectSlug) => PROJECTS_DATA.find((p) => p.slug === projectSlug))
    .filter((p): p is (typeof PROJECTS_DATA)[number] => Boolean(p));
  const seoTitle = SERVICE_SEO_TITLES[service.slug] || service.title;

  const schema: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      serviceType: service.category,
      category: service.category,
      description: service.summary,
      url: `${SITE_URL}/services/${service.slug}`,
      inLanguage: 'en',
      areaServed: buildAreaServedSchema(),
      provider: {
        '@type': 'Organization',
        '@id': SITE_CONFIG.schemaIds.organization,
        name: SITE_CONFIG.name,
        url: SITE_URL,
      },
    },
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: service.title, path: `/services/${service.slug}` },
    ]),
  ];

  if (service.faqs.length > 0) {
    schema.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: service.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return (
    <PageTransition>
      <SEO
        title={seoTitle}
        description={service.summary}
        canonicalPath={`/services/${service.slug}`}
        keywords={[
          service.title,
          seoTitle,
          ...CONTACT_DETAILS.localSeoRegions.map((loc) => `${service.title} in ${loc}`),
          service.category,
          SITE_CONFIG.name,
        ]}
        schema={schema}
      />

      {/* Hero */}
      <section className="border-b border-slate-200 dark:border-white/[0.08] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Services</span>
          </Link>

          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2.5 text-xs font-medium tracking-[0.06em] uppercase text-[#2948D6] dark:text-[#67E8F9]">
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{service.category}</span>
              </div>
              <h1 className="mt-4 font-display text-[clamp(2.15rem,4vw,3.5rem)] font-semibold tracking-[-0.03em] text-slate-950 dark:text-white leading-[1.08] text-balance">
                {service.heroHeadline}
              </h1>
              <p className="mt-6 text-base sm:text-[17px] leading-[1.68] text-slate-600 dark:text-slate-300 max-w-[60ch]">
                {service.introduction}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <LinkButton to={`/get-a-quote?service=${encodeURIComponent(service.title)}`} size="lg">
                  <span>Request a Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </LinkButton>
                <LinkButton to="/contact" variant="secondary" size="lg">
                  Talk to an Expert
                </LinkButton>
              </div>
            </div>

            <div className="lg:col-span-4 border-t border-slate-200 pt-6 lg:border-t-0 lg:border-l lg:pt-1 lg:pl-8 dark:border-white/[0.08]">
              <p className="text-xs font-medium tracking-[0.04em] uppercase text-slate-500 dark:text-slate-400 mb-4">
                Scope Includes
              </p>
              <ul className="space-y-3 text-sm text-slate-800 dark:text-slate-200">
                {service.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#2948D6] dark:text-[#67E8F9] mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Domains for Sale (Domain Solutions only) */}
      {service.slug === 'domain-solutions' ? <DomainsForSaleSection /> : null}

      {/* Problems We Solve & Approach */}
      <section className="py-16 sm:py-24 border-b border-slate-200 bg-[#F6F8FB] dark:border-white/[0.08] dark:bg-[#0B1020]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              kicker="Problems We Solve"
              title="Removing technical friction that slows growth."
            />
            <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/[0.08] dark:border-white/[0.08]">
              {service.problemsWeSolve.map((prob, idx) => (
                <Reveal key={prob.title} delay={idx * 0.05}>
                  <div className="py-6">
                    <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-slate-950 dark:text-white">
                      {prob.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {prob.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <SectionHeading kicker="Our Approach" title="Disciplined execution." />
            <ul className="mt-10 space-y-5">
              {service.approach.map((item, idx) => (
                <li
                  key={item}
                  className="border-t border-slate-300 pt-4 dark:border-white/15 flex gap-4"
                >
                  <span className="font-mono text-xs tabular-nums text-[#2948D6] dark:text-[#67E8F9] mt-1">
                    0{idx + 1}
                  </span>
                  <p className="text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                    {item}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-10 border-t border-slate-200 pt-6 dark:border-white/[0.08]">
              <p className="text-xs font-medium tracking-[0.04em] uppercase text-slate-500 dark:text-slate-400 mb-3">
                Key Business Benefits
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#2948D6] dark:text-[#67E8F9] mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features & Tech */}
      <section className="py-16 sm:py-24 border-b border-slate-200 dark:border-white/[0.08]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <SectionHeading
            kicker="Key Features"
            title={`What goes into every ${service.title.toLowerCase()} engagement.`}
          />
          <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2">
            {service.keyFeatures.map((feat, idx) => (
              <div
                key={feat.title}
                className="border-t border-slate-200 pt-6 dark:border-white/[0.08]"
              >
                <span className="font-mono text-xs tabular-nums text-[#2948D6] dark:text-[#67E8F9]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold tracking-[-0.02em] text-slate-950 dark:text-white">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 pt-10 border-t border-slate-200 dark:border-white/[0.08]">
            <p className="text-sm font-medium text-slate-900 dark:text-white">
              Technologies commonly used
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3 lg:grid-cols-4">
              {service.technologies.map((tech) => (
                <li
                  key={tech}
                  className="flex items-center gap-3 py-1.5 text-sm text-slate-700 dark:text-slate-300"
                >
                  <TechIcon
                    name={tech}
                    className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400"
                  />
                  <span className="truncate">{tech}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 sm:py-24 border-b border-slate-200 bg-[#080D1A] text-white dark:border-white/[0.08]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.06em] uppercase text-[#67E8F9]">
            Delivery Flow
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.65rem,3vw,2.5rem)] font-semibold tracking-[-0.03em] leading-[1.12] text-white max-w-2xl">
            How we take this from brief to production.
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step) => (
              <div
                key={step.step}
                className="border-t border-white/15 pt-6"
              >
                <span className="font-display text-3xl font-semibold tracking-[-0.03em] tabular-nums text-[#67E8F9]/90">
                  {step.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold tracking-[-0.02em] text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Live Examples (Claim-to-Proof & Internal Linking) */}
      {relatedProjects.length > 0 ? (
        <section className="py-16 sm:py-24 border-b border-slate-200 dark:border-white/[0.08]">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                kicker="Selected Work"
                title="Live builds demonstrating this capability."
              />
              <Link
                to="/portfolio"
                className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-slate-900 underline decoration-slate-300 underline-offset-[6px] transition-colors hover:text-[#2948D6] hover:decoration-[#2948D6] dark:text-slate-100 dark:decoration-white/25 dark:hover:text-[#67E8F9] dark:hover:decoration-[#67E8F9] whitespace-nowrap shrink-0"
              >
                <span>View full portfolio</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} compact />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Service FAQs */}
      {service.faqs.length > 0 ? (
        <section className="py-16 sm:py-24 border-b border-slate-200 dark:border-white/[0.08]">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
              <SectionHeading kicker="FAQs" title="Common questions." />
            </div>
            <div className="lg:col-span-8">
              <Accordion
                items={service.faqs.map((faq, idx) => ({
                  id: `${service.slug}-faq-${idx}`,
                  question: faq.question,
                  answer: faq.answer,
                }))}
              />
            </div>
          </div>
        </section>
      ) : null}

      {/* Related Services */}
      {related.length > 0 ? (
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <SectionHeading kicker="Related Services" title="Pair this with complementary capabilities." />
            <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, idx) => (
                <ServiceCard key={item.slug} service={item} index={idx} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <FinalCtaSection
        title={`Ready to discuss ${service.title}?`}
        description="Share your requirements and our team will reply with clear scoping notes, recommended architecture, and next steps."
      />
    </PageTransition>
  );
}
