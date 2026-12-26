import { EngagementModel, ProcessStepItem, StatMetric, TechStackGroup } from '../types';
import { SITE_CONFIG } from '../config/site';
import { PROJECTS_DATA } from './projects';
import { SERVICES_DATA } from './services';
import { INDUSTRIES_DATA } from './industries';

export const COMPANY_INFO = {
  name: SITE_CONFIG.name,
  legalName: SITE_CONFIG.legalName,
  tagline: SITE_CONFIG.tagline,
  description: SITE_CONFIG.companyDescription,
  email: SITE_CONFIG.email,
  phone: SITE_CONFIG.phone,
  address: SITE_CONFIG.address,
  availability: SITE_CONFIG.availability,
  heroImage: SITE_CONFIG.assets.heroImage,
  socials: SITE_CONFIG.socials,
};

export const STATS_DATA: StatMetric[] = [
  {
    id: 'projects',
    label: 'Live Projects',
    value: PROJECTS_DATA.length,
    suffix: '+',
    note: 'Web, mobile, SaaS & AI builds',
  },
  {
    id: 'capabilities',
    label: 'Core Capabilities',
    value: SERVICES_DATA.length,
    suffix: '',
    note: 'Design, engineering & cloud',
  },
  {
    id: 'industries',
    label: 'Industries Served',
    value: INDUSTRIES_DATA.length,
    suffix: '',
    note: `Across ${SITE_CONFIG.country} & globally`,
  },
  {
    id: 'ownership',
    label: 'Code Ownership',
    value: 100,
    suffix: '%',
    note: 'Full repo & infra handoff',
  },
];

export const DELIVERY_PHASES: ProcessStepItem[] = [
  {
    number: '01',
    title: 'Discover & Scope',
    description: 'Align on business goals, core user workflows, integrations, and clear milestone estimates.',
    deliverable: 'Written spec & roadmap',
  },
  {
    number: '02',
    title: 'Design & Prototype',
    description: 'Map crisp UX flows, responsive light/dark systems, and interactive Figma screens.',
    deliverable: 'Approved UI prototype',
  },
  {
    number: '03',
    title: 'Engineer & Test',
    description: 'Ship modular frontend, backend, mobile, and API code with thorough QA before release.',
    deliverable: 'Weekly staging builds',
  },
  {
    number: '04',
    title: 'Launch & Support',
    description: 'Deploy cleanly to edge/cloud infrastructure with monitoring, backups, and ongoing iteration.',
    deliverable: 'Live production system',
  },
];

export const CORE_DISCIPLINES = [
  {
    number: '01',
    title: 'Full-Stack & SaaS',
    focus: 'Multi-tenant web platforms, APIs, databases, and offline-first desktop tooling built with TypeScript, React, Node.js, and SQL.',
  },
  {
    number: '02',
    title: 'Mobile Engineering',
    focus: 'Android and iOS applications using Flutter and React Native with local payment integrations including eSewa, Khalti, and Fonepay.',
  },
  {
    number: '03',
    title: 'Product & Brand UI/UX',
    focus: 'Clean, accessible design systems, responsive marketing sites, and editorial layouts tailored for fast mobile comprehension.',
  },
  {
    number: '04',
    title: 'Cloud, SEO & Growth',
    focus: 'Edge deployment on Cloudflare Pages and AWS, technical SEO, structured metadata, and long-term maintenance retainers.',
  },
];

export const COMPANY_VALUES = [
  {
    title: 'Engineering Rigor',
    description: 'Clean typing, predictable architecture, and automated checks protect client investments years after handoff.',
  },
  {
    title: 'Business First',
    description: 'Technology exists to solve operational friction, accelerate revenue, or sharpen customer experience—never for hype.',
  },
  {
    title: 'Radical Clarity',
    description: 'Straightforward timelines, candid risk flagging, and plain-language updates keep stakeholders aligned.',
  },
  {
    title: 'Long-Term Ownership',
    description: 'We build systems clients fully own and understand, backed by clean documentation and dependable support.',
  },
];

export const COMPANY_JOURNEY = [
  { year: 'Year 1', title: 'Engineering Foundations', detail: 'Formed a senior collective focused on custom web apps and reliable API development for early-stage startups.' },
  { year: 'Year 3', title: 'Mobile & SaaS Practice', detail: 'Expanded into cross-platform React Native/Flutter builds, multi-tenant SaaS platforms, and dedicated UI/UX design systems.' },
  { year: 'Year 5', title: 'Cloud, Data & Enterprise', detail: 'Added dedicated DevOps, database migration, custom CRM, and ongoing maintenance retainers for international businesses.' },
  { year: 'Today', title: 'Full-Lifecycle Technology Partner', detail: 'Helping startups, SMBs, and enterprises worldwide design, ship, secure, and scale mission-critical digital products.' },
];

export const SOLUTIONS_DATA = [
  {
    id: 'sol-startups',
    audience: 'Startups & Founders',
    headline: 'Go from validated idea to launch-ready product without overbuilding.',
    summary: 'Focused discovery, clickable UI/UX prototypes, MVP architecture, and rapid weekly sprint releases built for early traction and investor diligence.',
    includedSlugs: ['ui-ux-design', 'saas-development', 'mobile-app-development', 'cloud-computing'],
    outcomes: ['Faster time to first paying user', 'Clean codebase ready for Series A hiring', 'Multi-tenant foundation from day one'],
  },
  {
    id: 'sol-smb',
    audience: 'Small & Medium Businesses',
    headline: 'Replace slow websites and spreadsheet chaos with dependable digital systems.',
    summary: 'High-converting corporate sites, headless commerce storefronts, custom CRMs, SEO optimization, and automated lead pipelines that win business daily.',
    includedSlugs: ['website-development', 'crm-development', 'seo-optimization', 'digital-marketing'],
    outcomes: ['Higher inbound lead quality', 'Less repetitive manual admin work', 'Predictable digital growth channel'],
  },
  {
    id: 'sol-enterprise',
    audience: 'Enterprises & Organizations',
    headline: 'Modernize legacy software, migrate critical data, and automate operations.',
    summary: 'Custom internal software, API ecosystems, zero-data-loss database migrations, security audits, DevOps pipelines, and SLA-backed maintenance.',
    includedSlugs: ['custom-software-development', 'database-migration', 'devops-solutions', 'cybersecurity-consulting'],
    outcomes: ['Full source-code and data ownership', 'Hardened cloud and access posture', 'Smooth integration with existing ERPs'],
  },
  {
    id: 'sol-commerce',
    audience: 'E-commerce & Marketplaces',
    headline: 'Build storefronts and on-demand platforms engineered for peak conversion.',
    summary: 'Fast Shopify/headless builds, multi-vendor marketplaces, delivery apps, checkout optimization, and automated payment splits.',
    includedSlugs: ['on-demand-app-development', 'app-customization', 'api-integration', 'hosting-solutions'],
    outcomes: ['Higher mobile checkout speed', 'Reliable fulfillment and dispatch flows', 'Elastic uptime during peak campaigns'],
  },
];

export const TECH_STACK_GROUPS: TechStackGroup[] = [
  {
    number: '01',
    category: 'Web & Frontend',
    summary: 'Accessible, fast-loading interfaces built for mobile and desktop clarity.',
    items: ['React & TypeScript', 'Next.js & Vite', 'Tailwind CSS', 'CMS & Editorial Portals'],
  },
  {
    number: '02',
    category: 'Mobile & Payments',
    summary: 'Cross-platform customer and rider apps with regional checkout flows.',
    items: ['Flutter & React Native', 'Android (Play Store)', 'iOS (App Store)', 'eSewa, Khalti, Fonepay & Stripe'],
  },
  {
    number: '03',
    category: 'Backend, SaaS & Data',
    summary: 'Multi-tenant platforms, offline-first systems, and resilient API layers.',
    items: ['Node.js & REST / GraphQL', 'PostgreSQL & SQL', 'Offline-First Sync', 'AI Workflow Integrations'],
  },
  {
    number: '04',
    category: 'Cloud, Security & SEO',
    summary: 'Predictable deployment pipelines, edge speed, and measurable search visibility.',
    items: ['Cloudflare Pages & AWS', 'CI/CD & DevOps', 'Technical SEO & Schema', 'Ongoing Care & Backups'],
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    number: '01',
    title: 'Fixed-Scope Build',
    cadence: 'Milestone-based delivery',
    bestFor: 'Websites, MVPs, redesigns & defined launches',
    description: 'Clear written scope, agreed milestones, and weekly staging demos from kickoff through production release.',
    included: ['Written spec & milestone plan', 'Responsive UI/UX design system', 'Full source-code & repo handoff'],
  },
  {
    number: '02',
    title: 'Dedicated Sprint Team',
    cadence: 'Ongoing weekly cadence',
    bestFor: 'Growing SaaS products & multi-platform ecosystems',
    description: 'Embed directly with our engineers and designers for continuous roadmap shipping, rapid iteration, and shared backlog ownership.',
    included: ['Direct Slack / call collaboration', 'Bi-weekly release rhythm', 'QA, code review & architecture'],
  },
  {
    number: '03',
    title: 'Care & Growth Retainer',
    cadence: 'Monthly support plan',
    bestFor: 'Live sites, apps & revenue-critical platforms',
    description: 'Keep shipped products fast, secure, and evolving with proactive maintenance, technical SEO, and priority bug resolution.',
    included: ['Security & dependency updates', 'Backup & uptime checks', 'Small feature & SEO sprints'],
  },
];
