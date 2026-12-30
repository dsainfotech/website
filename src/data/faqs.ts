import { FaqItem } from '../types';
import { CONTACT_DETAILS } from '../config/contact';
import { SITE_CONFIG } from '../config/site';

export const GENERAL_FAQS: FaqItem[] = [
  {
    id: 'faq-what-is',
    question: 'What is DSA Infotech?',
    answer:
      `${SITE_CONFIG.legalName} (${SITE_CONFIG.name}) is a software development, SaaS engineering, and IT solutions company headquartered in ${CONTACT_DETAILS.addressWithAlt}. We design, engineer, launch, and maintain custom software, websites, mobile applications, multi-tenant SaaS products, CRM systems, cloud infrastructure, technical SEO, AI integrations, and domain solutions for startups, SMBs, and enterprises across Nepal, India, and worldwide.`,
  },
  {
    id: 'faq-services',
    question: 'What services does DSA Infotech provide?',
    answer:
      'We provide 21 end-to-end software and IT services: custom software development, website and e-commerce development, Android and iOS mobile app development (Flutter, React Native, Kotlin, Swift), full-stack web applications, multi-tenant SaaS products, custom CRM and business management systems, on-demand delivery apps, app customization, UI/UX design, API integration, cloud computing, DevOps, database migration, hosting, domain solutions, cybersecurity reviews, AI integration, software testing & QA, technical SEO, digital marketing, and ongoing maintenance.',
  },
  {
    id: 'faq-business-systems',
    question: 'Can DSA Infotech build custom business management software and industry platforms?',
    answer:
      'Yes. Our team builds custom business management, inventory, billing, accounting, and workflow systems tailored to how your business operates—grounded in live builds such as StockForge (inventory and business management SaaS), SajhaBook (accounting and ledger SaaS), LinkWise AI (AI workflow tool), Toeato, Beautiva, and Salonline (on-demand delivery and booking platforms), WeAreKids, PSC Nepal, and Nepal MCQ (EdTech and exam platforms), Surya Hospital & IVF Centre and Nepal Health Sewa (healthcare), Pradeshik Khabar (digital news), Raut Legal Associates (legal), and House of Fashion Nepal (e-commerce).',
  },
  {
    id: 'faq-technologies',
    question: 'What technologies does DSA Infotech use?',
    answer:
      'We work with modern, maintainable technologies across frontend, backend, mobile, data, and cloud: HTML5, CSS3, JavaScript, TypeScript, React, Next.js, Vue.js, Tailwind CSS, SASS, Node.js, Express, Python, PHP, Laravel, GraphQL, Flutter, React Native, Kotlin, Swift, PostgreSQL, MySQL, MongoDB, Redis, Firebase, AWS, Cloudflare, Docker, Figma, WordPress, and Shopify—plus local and global payment gateways including eSewa, Khalti, Fonepay, and Stripe.',
  },
  {
    id: 'faq-nepal-india',
    question: 'Where is DSA Infotech located, and can businesses in Nepal and India hire you?',
    answer:
      `Yes. ${SITE_CONFIG.legalName} is headquartered in ${CONTACT_DETAILS.addressWithAlt}. We work with businesses locally in Birgunj, Parsa, Bara, Narayani, and across Madhesh Province (Madhesh Pradesh)—as well as remotely with teams in Janakpur, Kathmandu, Pokhara, and throughout Nepal, across India (including Bengaluru/Bangalore, Karnataka, Delhi, Mumbai, Hyderabad, Chennai, Lucknow, and Patna), and worldwide. Our live portfolio includes delivered platforms in both Nepal and India.`,
  },
  {
    id: 'faq-cost',
    question: 'How much does custom software or website development cost?',
    answer:
      'Cost depends on product scope, integration complexity, platform count (web, Android, iOS), and timeline. Focused business websites start much lower than multi-tenant SaaS products, CRM systems, or enterprise mobile suites. After a brief discovery call, we share a transparent written proposal with phased milestones and fixed or sprint-based estimates.',
  },
  {
    id: 'faq-timeline',
    question: 'How long does it take to develop a website or mobile app?',
    answer:
      'A corporate or marketing website typically launches in 3 to 6 weeks depending on page count, CMS structure, and content readiness. Custom e-commerce stores, business portals, mobile apps, and SaaS MVPs generally range from 6 to 12+ weeks with weekly staging demos.',
  },
  {
    id: 'faq-mobile',
    question: 'Do you develop Android and iOS mobile applications?',
    answer:
      'Yes. We build native Android (Kotlin) and iOS (Swift) applications as well as cross-platform apps using Flutter and React Native—complete with backend APIs, admin consoles, payment integrations, and Play Store / App Store deployment support.',
  },
  {
    id: 'faq-seo',
    question: 'Does DSA Infotech provide SEO and AI search optimization services?',
    answer:
      'Yes. We deliver technical SEO audits, Core Web Vitals optimization, semantic HTML, structured Schema.org data, local SEO setup, XML sitemaps, crawlability fixes, on-page architecture, and clear content strategies built for Google, Bing, Yahoo, DuckDuckGo, and AI answer engines.',
  },
  {
    id: 'faq-customize',
    question: 'Can you customize, modernize, or maintain existing software?',
    answer:
      'Yes. We step into existing web, mobile, and business applications to ship new features, redesign UI/UX, optimize databases, fix bugs, harden security, and integrate APIs—backed by flexible monthly maintenance and support plans.',
  },
  {
    id: 'faq-hosting',
    question: 'Do you provide hosting, domain registration, and DNS management?',
    answer:
      'Yes. We help with new domain sourcing, registration, renewals, registrar transfers, DNS record setup, email deliverability (SPF/DKIM/DMARC), SSL/TLS certificates, and cloud, VPS, or managed server deployment.',
  },
  {
    id: 'faq-contact',
    question: 'How can I request a software development quotation or contact DSA Infotech?',
    answer:
      `You can request a structured estimate anytime at ${SITE_CONFIG.url}/get-a-quote, send a message through ${SITE_CONFIG.url}/contact, or email our team directly at ${CONTACT_DETAILS.email}.`,
  },
];
