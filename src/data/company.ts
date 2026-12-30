import {
  EngagementModel,
  ProcessStepItem,
  StatMetric,
  TechCatalogCategory,
  TechCatalogItem,
  TechStackGroup,
} from '../types';
import { SITE_CONFIG } from '../config/site';
import { PROJECTS_DATA } from './projects';
import { SERVICES_DATA } from './services';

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
  aboutImage: SITE_CONFIG.assets.aboutImage,
  socials: SITE_CONFIG.socials,
};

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

export const TECH_CATALOG_CATEGORIES: TechCatalogCategory[] = [
  'Frontend',
  'Backend & APIs',
  'Mobile',
  'Database & Cloud',
  'Design & CMS',
];

export const TECH_CATALOG: TechCatalogItem[] = [
  // Frontend (8)
  { name: 'HTML5', category: 'Frontend', iconClass: 'text-[#E34F26] dark:text-[#FF7852]', hoverBgClass: 'hover:bg-[#E34F26]/[0.05] dark:hover:bg-[#E34F26]/[0.10]' },
  { name: 'CSS3', category: 'Frontend', iconClass: 'text-[#1D4ED8] dark:text-[#60A5FA]', hoverBgClass: 'hover:bg-[#2563EB]/[0.05] dark:hover:bg-[#2563EB]/[0.10]' },
  { name: 'JavaScript', category: 'Frontend', iconClass: 'text-[#CA8A04] dark:text-[#FACC15]', hoverBgClass: 'hover:bg-[#EAB308]/[0.06] dark:hover:bg-[#FACC15]/[0.10]' },
  { name: 'TypeScript', category: 'Frontend', iconClass: 'text-[#2563EB] dark:text-[#60A5FA]', hoverBgClass: 'hover:bg-[#3178C6]/[0.06] dark:hover:bg-[#3178C6]/[0.11]' },
  { name: 'React', category: 'Frontend', iconClass: 'text-[#0284C7] dark:text-[#38BDF8]', hoverBgClass: 'hover:bg-[#0EA5E9]/[0.06] dark:hover:bg-[#38BDF8]/[0.10]' },
  { name: 'Next.js', category: 'Frontend', iconClass: 'text-slate-900 dark:text-slate-100', hoverBgClass: 'hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.07]' },
  { name: 'Vue.js', category: 'Frontend', iconClass: 'text-[#15803D] dark:text-[#4ADE80]', hoverBgClass: 'hover:bg-[#16A34A]/[0.06] dark:hover:bg-[#4ADE80]/[0.10]' },
  { name: 'Tailwind CSS', category: 'Frontend', iconClass: 'text-[#0891B2] dark:text-[#22D3EE]', hoverBgClass: 'hover:bg-[#06B6D4]/[0.06] dark:hover:bg-[#22D3EE]/[0.10]' },

  // Backend & APIs (6)
  { name: 'Node.js', category: 'Backend & APIs', iconClass: 'text-[#15803D] dark:text-[#4ADE80]', hoverBgClass: 'hover:bg-[#22C55E]/[0.06] dark:hover:bg-[#4ADE80]/[0.10]' },
  { name: 'Express', category: 'Backend & APIs', iconClass: 'text-slate-800 dark:text-slate-200', hoverBgClass: 'hover:bg-slate-800/[0.04] dark:hover:bg-white/[0.07]' },
  { name: 'Python', category: 'Backend & APIs', iconClass: 'text-[#2563EB] dark:text-[#60A5FA]', hoverBgClass: 'hover:bg-[#2563EB]/[0.05] dark:hover:bg-[#60A5FA]/[0.10]' },
  { name: 'PHP', category: 'Backend & APIs', iconClass: 'text-[#4F46E5] dark:text-[#818CF8]', hoverBgClass: 'hover:bg-[#6366F1]/[0.06] dark:hover:bg-[#818CF8]/[0.10]' },
  { name: 'Laravel', category: 'Backend & APIs', iconClass: 'text-[#DC2626] dark:text-[#F87171]', hoverBgClass: 'hover:bg-[#EF4444]/[0.05] dark:hover:bg-[#F87171]/[0.10]' },
  { name: 'GraphQL', category: 'Backend & APIs', iconClass: 'text-[#BE185D] dark:text-[#F472B6]', hoverBgClass: 'hover:bg-[#EC4899]/[0.05] dark:hover:bg-[#F472B6]/[0.10]' },

  // Mobile (4)
  { name: 'Flutter', category: 'Mobile', iconClass: 'text-[#0284C7] dark:text-[#38BDF8]', hoverBgClass: 'hover:bg-[#0EA5E9]/[0.06] dark:hover:bg-[#38BDF8]/[0.10]' },
  { name: 'React Native', category: 'Mobile', iconClass: 'text-[#0369A1] dark:text-[#67E8F9]', hoverBgClass: 'hover:bg-[#0EA5E9]/[0.06] dark:hover:bg-[#67E8F9]/[0.10]' },
  { name: 'Kotlin', category: 'Mobile', iconClass: 'text-[#7C3AED] dark:text-[#A78BFA]', hoverBgClass: 'hover:bg-[#7C3AED]/[0.06] dark:hover:bg-[#A78BFA]/[0.10]' },
  { name: 'Swift', category: 'Mobile', iconClass: 'text-[#EA580C] dark:text-[#FB923C]', hoverBgClass: 'hover:bg-[#F97316]/[0.06] dark:hover:bg-[#FB923C]/[0.10]' },

  // Database & Cloud (8)
  { name: 'PostgreSQL', category: 'Database & Cloud', iconClass: 'text-[#1E40AF] dark:text-[#60A5FA]', hoverBgClass: 'hover:bg-[#2563EB]/[0.06] dark:hover:bg-[#60A5FA]/[0.10]' },
  { name: 'MySQL', category: 'Database & Cloud', iconClass: 'text-[#0369A1] dark:text-[#38BDF8]', hoverBgClass: 'hover:bg-[#0284C7]/[0.06] dark:hover:bg-[#38BDF8]/[0.10]' },
  { name: 'MongoDB', category: 'Database & Cloud', iconClass: 'text-[#15803D] dark:text-[#4ADE80]', hoverBgClass: 'hover:bg-[#16A34A]/[0.06] dark:hover:bg-[#4ADE80]/[0.10]' },
  { name: 'Redis', category: 'Database & Cloud', iconClass: 'text-[#B91C1C] dark:text-[#F87171]', hoverBgClass: 'hover:bg-[#DC2626]/[0.05] dark:hover:bg-[#F87171]/[0.10]' },
  { name: 'Firebase', category: 'Database & Cloud', iconClass: 'text-[#D97706] dark:text-[#FBBF24]', hoverBgClass: 'hover:bg-[#F59E0B]/[0.06] dark:hover:bg-[#FBBF24]/[0.10]' },
  { name: 'AWS', category: 'Database & Cloud', iconClass: 'text-[#C2410C] dark:text-[#FB923C]', hoverBgClass: 'hover:bg-[#EA580C]/[0.05] dark:hover:bg-[#FB923C]/[0.10]' },
  { name: 'Cloudflare', category: 'Database & Cloud', iconClass: 'text-[#EA580C] dark:text-[#FDBA74]', hoverBgClass: 'hover:bg-[#F97316]/[0.06] dark:hover:bg-[#F97316]/[0.10]' },
  { name: 'Docker', category: 'Database & Cloud', iconClass: 'text-[#0284C7] dark:text-[#38BDF8]', hoverBgClass: 'hover:bg-[#0EA5E9]/[0.06] dark:hover:bg-[#38BDF8]/[0.10]' },

  // Design & CMS (4)
  { name: 'Figma', category: 'Design & CMS', iconClass: 'text-[#9333EA] dark:text-[#C084FC]', hoverBgClass: 'hover:bg-[#A855F7]/[0.06] dark:hover:bg-[#C084FC]/[0.10]' },
  { name: 'WordPress', category: 'Design & CMS', iconClass: 'text-[#1D4ED8] dark:text-[#60A5FA]', hoverBgClass: 'hover:bg-[#2563EB]/[0.05] dark:hover:bg-[#60A5FA]/[0.10]' },
  { name: 'Shopify', category: 'Design & CMS', iconClass: 'text-[#15803D] dark:text-[#4ADE80]', hoverBgClass: 'hover:bg-[#16A34A]/[0.06] dark:hover:bg-[#4ADE80]/[0.10]' },
  { name: 'SASS', category: 'Design & CMS', iconClass: 'text-[#BE185D] dark:text-[#F472B6]', hoverBgClass: 'hover:bg-[#DB2777]/[0.05] dark:hover:bg-[#F472B6]/[0.10]' },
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

export interface TeamRoleGroup {
  id: string;
  code: string;
  role: string;
  department: string;
  summary: string;
  skills: string[];
  accent: 'blue' | 'cyan' | 'violet' | 'slate';
}

export const TEAM_SQUADS: TeamRoleGroup[] = [
  {
    id: 'team-leadership',
    code: 'EL',
    role: 'Architecture & Tech Leadership',
    department: 'Strategy & Direction',
    summary: 'Guides technical discovery, system design, data modeling, code reviews, and long-term maintainability across every active build.',
    skills: ['System Architecture', 'API Contracts', 'Technical Scoping'],
    accent: 'blue',
  },
  {
    id: 'team-fullstack',
    code: 'FS',
    role: 'Full-Stack & SaaS Engineers',
    department: 'Web Engineering',
    summary: 'Builds responsive web apps, multi-tenant SaaS platforms, dashboards, and resilient backend APIs ready for real traffic.',
    skills: ['React & TypeScript', 'Node.js', 'PostgreSQL & SQL'],
    accent: 'cyan',
  },
  {
    id: 'team-mobile',
    code: 'MB',
    role: 'Mobile App Engineers',
    department: 'Android & iOS',
    summary: 'Ships smooth cross-platform consumer, rider, and operations apps with offline sync and regional checkout integrations.',
    skills: ['Flutter', 'React Native', 'eSewa / Khalti / Stripe'],
    accent: 'violet',
  },
  {
    id: 'team-design',
    code: 'UX',
    role: 'Product & UI/UX Designers',
    department: 'Design Systems',
    summary: 'Crafts accessible light and dark interfaces, clear user journeys, interactive prototypes, and disciplined visual hierarchy.',
    skills: ['Figma Prototyping', 'Design Systems', 'WCAG Accessibility'],
    accent: 'blue',
  },
  {
    id: 'team-cloud',
    code: 'CD',
    role: 'Cloud, DevOps & QA',
    department: 'Reliability & Security',
    summary: 'Automates CI/CD releases, hardens cloud infrastructure, runs pre-launch testing, and monitors production uptime and backups.',
    skills: ['Cloudflare & AWS', 'CI/CD Pipelines', 'QA & Hardening'],
    accent: 'slate',
  },
  {
    id: 'team-growth',
    code: 'SG',
    role: 'SEO & Growth Specialists',
    department: 'Search & Care',
    summary: 'Improves Core Web Vitals, structured schema, technical SEO foundations, and analytics tracking so shipped sites keep growing.',
    skills: ['Technical SEO', 'Schema & Analytics', 'Performance Audits'],
    accent: 'cyan',
  },
];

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
    id: 'squads',
    label: 'Team Disciplines',
    value: TEAM_SQUADS.length,
    suffix: '',
    note: 'Architecture, build & growth',
  },
  {
    id: 'ownership',
    label: 'Code Ownership',
    value: 100,
    suffix: '%',
    note: 'Full repo & infra handoff',
  },
];

export const STUDIO_STANDARDS = [
  {
    title: 'Direct Engineer Access',
    description: 'You talk directly with the people designing and writing your software—no telephone game through layers of account managers.',
  },
  {
    title: 'Written Specs Before Code',
    description: 'Every project starts with documented workflows, clear milestones, and realistic delivery estimates before sprint one.',
  },
  {
    title: 'Weekly Staging Demos',
    description: 'See working software every week in a live staging link so feedback happens early when adjustments are fast and low-cost.',
  },
  {
    title: 'Performance & Accessibility Built In',
    description: 'Fast mobile load times, clean semantic markup, keyboard access, and high-contrast themes are treated as baseline requirements.',
  },
  {
    title: 'Regional & Global Readiness',
    description: 'Fluent across local gateways like eSewa, Khalti, and Fonepay as well as global tooling like Stripe, AWS, and Cloudflare.',
  },
  {
    title: 'Clean Handoff & Documentation',
    description: 'Full repository access, environment guides, deployment runbooks, and optional retainers ensure zero vendor lock-in.',
  },
];

export const STUDIO_FACTS = [
  { label: 'Headquarters', value: `${SITE_CONFIG.city}, ${SITE_CONFIG.region}, ${SITE_CONFIG.country}` },
  { label: 'Legal Entity', value: SITE_CONFIG.legalName },
];

/**
 * Industries backed strictly by live delivered projects in PROJECTS_DATA.
 * Used for E-E-A-T, structured data knowsAbout, and AI discovery context (no fabricated claims).
 */
export const VERIFIED_INDUSTRIES_SERVED = [
  { name: 'Inventory, Billing & Business Management Software', projects: ['stockforge', 'sajhabook'] },
  { name: 'Healthcare, Hospital & IVF Platforms', projects: ['surya-hospital-ivf', 'nepal-health-sewa'] },
  { name: 'Education, EdTech & Exam Preparation', projects: ['wearekids', 'psc-nepal', 'nepal-mcq'] },
  { name: 'On-Demand Delivery & Booking Marketplaces', projects: ['toeato', 'beautiva', 'salonline'] },
  { name: 'E-Commerce, Retail & Fashion', projects: ['house-of-fashion-nepal'] },
  { name: 'SaaS Products & AI Workflow Tools', projects: ['linkwise-ai', 'stockforge', 'sajhabook'] },
  { name: 'Digital News & Media Publishing', projects: ['pradeshik-khabar'] },
  { name: 'Legal & Professional Services', projects: ['raut-legal-associates'] },
  { name: 'Wellness, Beauty & Salon Booking', projects: ['healing-touch-spa-saloon', 'the-beard-shop', 'coiffure-meva'] },
] as const;

/**
 * Concise, search-intent-aligned page titles (<= 48 chars before " – DSA Infotech").
 */
export const SERVICE_SEO_TITLES: Record<string, string> = {
  'website-development': 'Website Development Services & Web Design',
  'mobile-app-development': 'Mobile App Development (Android, iOS & Flutter)',
  'full-stack-development': 'Full-Stack Web & Application Development',
  'saas-development': 'SaaS Product & Platform Development',
  'crm-development': 'Custom CRM & Business Software Development',
  'seo-optimization': 'SEO Services & Technical SEO Optimization',
  'digital-marketing': 'Digital Marketing & Growth Services',
  'on-demand-app-development': 'On-Demand Delivery & Booking App Development',
  'app-customization': 'App Customization & Modernization Services',
  'custom-software-development': 'Custom Software Development Services',
  'hosting-solutions': 'Managed Cloud & Web Hosting Solutions',
  'database-migration': 'Database Migration & Optimization Services',
  'domain-solutions': 'Domain Registration, Transfer & DNS Solutions',
  'ui-ux-design': 'UI/UX Design & Product Design Systems',
  'api-integration': 'API Development & Third-Party Integrations',
  'cloud-computing': 'Cloud Computing & Architecture Consulting',
  'devops-solutions': 'DevOps, CI/CD & Cloud Automation Solutions',
  'cybersecurity-consulting': 'Cybersecurity Audits & App Hardening',
  'ai-integration': 'AI Integration & Workflow Automation',
  'maintenance-support': 'Software Maintenance & Support Retainers',
  'software-testing-qa': 'Software Testing & QA Engineering Services',
};

/**
 * Verified mapping of services to genuine live portfolio case studies for
 * internal linking, E-E-A-T proof, and structured entity relationships.
 */
export const SERVICE_RELATED_PROJECTS: Record<string, string[]> = {
  'website-development': ['surya-hospital-ivf', 'raut-legal-associates', 'house-of-fashion-nepal'],
  'mobile-app-development': ['toeato', 'beautiva', 'salonline'],
  'full-stack-development': ['stockforge', 'sajhabook', 'wearekids'],
  'saas-development': ['stockforge', 'sajhabook', 'linkwise-ai'],
  'crm-development': ['stockforge', 'sajhabook', 'the-beard-shop'],
  'seo-optimization': ['surya-hospital-ivf', 'healing-touch-spa-saloon', 'pradeshik-khabar'],
  'digital-marketing': ['house-of-fashion-nepal', 'the-beard-shop', 'healing-touch-spa-saloon'],
  'on-demand-app-development': ['toeato', 'beautiva', 'salonline'],
  'app-customization': ['toeato', 'stockforge', 'pradeshik-khabar'],
  'custom-software-development': ['stockforge', 'sajhabook', 'psc-nepal'],
  'hosting-solutions': ['pradeshik-khabar', 'nepal-health-sewa', 'fourcoders'],
  'database-migration': ['stockforge', 'sajhabook', 'nepal-mcq'],
  'domain-solutions': ['fourcoders', 'raut-legal-associates', 'coiffure-meva'],
  'ui-ux-design': ['healing-touch-spa-saloon', 'the-beard-shop', 'coiffure-meva'],
  'api-integration': ['toeato', 'linkwise-ai', 'beautiva'],
  'cloud-computing': ['linkwise-ai', 'stockforge', 'psc-nepal'],
  'devops-solutions': ['linkwise-ai', 'toeato', 'sajhabook'],
  'cybersecurity-consulting': ['sajhabook', 'stockforge', 'surya-hospital-ivf'],
  'ai-integration': ['linkwise-ai', 'nepal-mcq', 'psc-nepal'],
  'maintenance-support': ['pradeshik-khabar', 'nepal-health-sewa', 'surya-hospital-ivf'],
  'software-testing-qa': ['toeato', 'beautiva', 'stockforge'],
};

