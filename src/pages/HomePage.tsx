import { SEO, SITE_URL } from '../components/common/SEO';
import { PageTransition } from '../components/animations/MotionPrimitives';
import { HeroSection } from '../components/sections/HeroSection';
import { StatsSection } from '../components/sections/StatsSection';
import { PortfolioPreviewSection } from '../components/sections/PortfolioPreviewSection';
import { ServicesOverviewSection } from '../components/sections/ServicesOverviewSection';
import { TechStackSection } from '../components/sections/TechStackSection';
import { ProcessSection } from '../components/sections/ProcessSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { FaqSection } from '../components/sections/FaqSection';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import { CONTACT_DETAILS, GENERAL_FAQS, SITE_CONFIG, getFeaturedProjects } from '../data';

const HOME_SCHEMA = [
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: GENERAL_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Featured Projects',
    itemListElement: getFeaturedProjects(7).map((project, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: project.title,
      url: `${SITE_URL}/portfolio/${project.slug}`,
    })),
  },
];

export default function HomePage() {
  return (
    <PageTransition>
      <SEO
        title={SITE_CONFIG.defaultTitle}
        description={SITE_CONFIG.defaultDescription}
        canonicalPath={SITE_CONFIG.routes.home}
        keywords={[
          SITE_CONFIG.name,
          SITE_CONFIG.legalName,
          ...CONTACT_DETAILS.localSeoRegions.map((loc) => `software development in ${loc}`),
          `IT company in ${CONTACT_DETAILS.city}`,
          `custom software development ${CONTACT_DETAILS.country}`,
          `SaaS product development ${CONTACT_DETAILS.country}`,
          `website development ${CONTACT_DETAILS.city}`,
          `mobile app development ${CONTACT_DETAILS.city}`,
          `SEO services ${CONTACT_DETAILS.city}`,
          `software company ${CONTACT_DETAILS.regionAlt}`,
          `software company ${CONTACT_DETAILS.legacyRegion}`,
          'CRM development',
          'AI integration',
          'cloud solutions',
          'domain solutions Nepal',
        ]}
        schema={HOME_SCHEMA}
      />
      <HeroSection />
      <StatsSection />
      <PortfolioPreviewSection />
      <ServicesOverviewSection />
      <TechStackSection />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <FinalCtaSection />
    </PageTransition>
  );
}
