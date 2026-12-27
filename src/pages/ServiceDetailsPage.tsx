import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { buildBreadcrumbSchema, SEO, SITE_URL } from '../components/common/SEO';
import { PageTransition, Reveal } from '../components/animations/MotionPrimitives';
import { SectionHeading } from '../components/common/SectionHeading';
import { Accordion } from '../components/ui/Accordion';
import { LinkButton } from '../components/ui/Button';
import { ServiceCard } from '../components/cards/ServiceCard';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import { TechIcon } from '../components/common/TechIcon';
import { useGetServiceBySlugQuery } from '../services/servicesApi';
import { SITE_CONFIG, getRelatedServices } from '../data';
import { getLucideIcon } from '../utils/iconMap';

export default function ServiceDetailsPage() {
  const { slug = '' } = useParams();
  const { data: service, isLoading } = useGetServiceBySlugQuery(slug);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24">
        <div className="h-10 w-64 rounded-lg bg-slate-100 dark:bg-[#0B1020]" />
        <div className="mt-6 h-16 w-full max-w-2xl rounded-lg bg-slate-100 dark:bg-[#0B1020]" />
      </div>
    );
  }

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
      provider: {
        '@type': 'Organization',
        '@id': SITE_CONFIG.schemaIds.organization,
        name: SITE_CONFIG.name,
        url: SITE_URL,
      },
      areaServed: SITE_CONFIG.areaServed,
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
        title={service.title}
        description={service.summary}
        canonicalPath={`/services/${service.slug}`}
        keywords={[
          service.title,
          service.category,
          SITE_CONFIG.name,
          SITE_CONFIG.shortLocation,
        ]}
        schema={schema}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-white/10 py-12 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid-pattern-light dark:grid-pattern-dark opacity-60"
        />
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Services</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-3 text-sm font-medium text-[#4169FF] dark:text-[#22D3EE]">
                <Icon className="h-5 w-5" />
                <span>{service.category}</span>
              </div>
              <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 dark:text-white leading-[1.1]">
                {service.heroHeadline}
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-[64ch]">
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

            <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-white/90 p-6 dark:border-white/10 dark:bg-[#0B1020]/90">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                Scope Includes
              </p>
              <ul className="space-y-2.5 text-sm text-slate-800 dark:text-slate-200">
                {service.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#4169FF] dark:text-[#22D3EE] mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Problems We Solve & Approach */}
      <section className="py-12 sm:py-20 lg:py-24 border-b border-slate-200 bg-[#F7F9FC] dark:border-white/10 dark:bg-[#0B1020]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <SectionHeading
              kicker="Problems We Solve"
              title="Removing technical friction that slows growth."
            />
            <div className="mt-10 grid grid-cols-1 gap-6">
              {service.problemsWeSolve.map((prob, idx) => (
                <Reveal key={prob.title} delay={idx * 0.05}>
                  <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#080D1A]">
                    <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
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
                  className="border-t border-slate-300 pt-4 dark:border-white/12 flex gap-4"
                >
                  <span className="font-mono text-xs tabular-nums text-[#4169FF] dark:text-[#22D3EE] mt-1">
                    0{idx + 1}
                  </span>
                  <p className="text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                    {item}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-10 rounded-xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#080D1A]">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                Key Business Benefits
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#4169FF] dark:text-[#22D3EE] mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features & Tech */}
      <section className="py-12 sm:py-20 lg:py-24 border-b border-slate-200 dark:border-white/10">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <SectionHeading
            kicker="Key Features"
            title={`What goes into every ${service.title.toLowerCase()} engagement.`}
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {service.keyFeatures.map((feat) => (
              <div
                key={feat.title}
                className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-white/10 dark:bg-[#0B1020]"
              >
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 pt-10 border-t border-slate-200 dark:border-white/10">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              Technologies commonly used
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {service.technologies.map((tech) => (
                <li
                  key={tech}
                  className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 dark:border-white/10 dark:bg-[#0B1020] dark:text-slate-300"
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
      <section className="py-12 sm:py-20 lg:py-24 border-b border-slate-200 bg-[#F7F9FC] dark:border-white/10 dark:bg-[#0B1020]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <SectionHeading
            kicker="Delivery Flow"
            title="How we take this from brief to production."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step) => (
              <div
                key={step.step}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#080D1A]"
              >
                <span className="font-mono text-xs tabular-nums text-[#4169FF] dark:text-[#22D3EE]">
                  {step.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service FAQs */}
      {service.faqs.length > 0 ? (
        <section className="py-12 sm:py-20 lg:py-24 border-b border-slate-200 dark:border-white/10">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 flex flex-col gap-8 sm:gap-10">
            <SectionHeading kicker="FAQs" title="Common questions." />
            <div className="w-full">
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
        <section className="py-12 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <SectionHeading kicker="Related Services" title="Pair this with complementary capabilities." />
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ServiceCard key={item.slug} service={item} />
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
