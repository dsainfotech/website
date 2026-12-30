import { FaqItem } from '../types';
import { CONTACT_DETAILS } from '../config/contact';
import { SITE_CONFIG } from '../config/site';

export const GENERAL_FAQS: FaqItem[] = [
  {
    id: 'faq-services',
    question: 'What services do you provide?',
    answer:
      'We offer end-to-end IT and software engineering services including website and e-commerce development, iOS and Android apps, full-stack and SaaS engineering, custom CRMs, on-demand platforms, app customization, SEO, digital marketing, UI/UX design, API integrations, cloud and DevOps setup, database migration, hosting, domains, cybersecurity reviews, AI integrations, QA testing, and ongoing maintenance.',
  },
  {
    id: 'faq-cost',
    question: 'How much does custom software development cost?',
    answer:
      'Cost depends on product scope, integration complexity, platform count, and timeline. Focused business websites and landing platforms start much lower than multi-tenant SaaS products or enterprise mobile suites. After a brief discovery call, we provide a transparent written proposal with phased milestones and fixed or sprint-based estimates.',
  },
  {
    id: 'faq-timeline',
    question: 'How long does it take to develop a website?',
    answer:
      'A crisp marketing or corporate website typically launches in 3 to 6 weeks depending on page count, custom CMS modeling, and content readiness. Custom e-commerce stores and integrated web portals generally range from 6 to 12 weeks with weekly review checkpoints.',
  },
  {
    id: 'faq-mobile',
    question: 'Do you develop Android and iOS applications?',
    answer:
      'Yes. We build native Android (Kotlin) and iOS (Swift) applications as well as high-performance cross-platform apps using React Native and Flutter—complete with backend APIs, admin consoles, and store deployment support.',
  },
  {
    id: 'faq-customize',
    question: 'Can you customize existing software?',
    answer:
      'Yes. We routinely step into existing applications to ship new features, modernize UI/UX, tune database performance, upgrade frameworks, and add third-party integrations without requiring an expensive rewrite.',
  },
  {
    id: 'faq-maintenance',
    question: 'Do you offer ongoing maintenance?',
    answer:
      'Yes. Flexible monthly support plans cover dependency and security updates, bug fixes, backup verification, uptime monitoring, and ongoing feature enhancements.',
  },
  {
    id: 'faq-hosting',
    question: 'Do you provide hosting and domain services?',
    answer:
      'Yes. We assist with cloud, VPS, and managed server setup, zero-downtime deployment pipelines, domain configuration, DNS migration, email deliverability records (SPF/DKIM/DMARC), and automated SSL/TLS certificates.',
  },
  {
    id: 'faq-apis',
    question: 'Can you integrate third-party APIs?',
    answer:
      'Yes. We integrate payment processors like Stripe, CRMs, ERPs, shipping carriers, SMS/email providers, authentication systems, and custom REST or GraphQL services with robust error handling and webhook safety.',
  },
  {
    id: 'faq-location',
    question: 'Where is DSA Infotech located and which areas do you serve?',
    answer:
      `${SITE_CONFIG.legalName} is headquartered in ${CONTACT_DETAILS.addressWithAlt}. We partner with startups, SMEs, and enterprises across ${CONTACT_DETAILS.city}, ${CONTACT_DETAILS.region}, and ${CONTACT_DETAILS.country}—as well as international clients worldwide—for custom software development, IT services, SaaS platforms, web and mobile apps, AI integration, cloud systems, and domain solutions.`,
  },
  {
    id: 'faq-global',
    question: 'Do you work with international clients?',
    answer:
      `Yes. Headquartered in ${SITE_CONFIG.shortLocation}, our delivery process is built for collaboration across ${SITE_CONFIG.country}, India, the Middle East, Europe, North America, and Asia-Pacific with clear async updates, milestone demos, and shared project boards.`,
  },
];
