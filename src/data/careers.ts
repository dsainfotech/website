import { SITE_CONFIG } from '../config/site';

export type CareerDepartment = 'All' | 'Engineering' | 'Design' | 'Quality' | 'Growth';

export interface CareerBenefit {
  id: string;
  title: string;
  description: string;
  iconKey: 'hybrid' | 'pay' | 'learning' | 'health' | 'hardware' | 'mentorship';
}

export interface HiringStep {
  number: string;
  title: string;
  duration: string;
  description: string;
  whatToExpect: string;
}

export interface CulturePrinciple {
  number: string;
  title: string;
  description: string;
}

export interface CareerRole {
  id: string;
  title: string;
  department: Exclude<CareerDepartment, 'All'>;
  type: string;
  location: string;
  experience: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export interface CareerFaq {
  id: string;
  question: string;
  answer: string;
}

export const CAREER_DEPARTMENTS: CareerDepartment[] = [
  'All',
  'Engineering',
  'Design',
  'Quality',
  'Growth',
];

export const CAREER_HIGHLIGHTS = [
  { label: 'Work Model', value: 'Hybrid & Remote' },
  { label: 'Studio Base', value: `${SITE_CONFIG.shortLocation} · NPT` },
  { label: 'Hiring Timeline', value: '4 Steps · ~2 Weeks' },
  { label: 'Growth Track', value: 'Direct Senior Mentorship' },
];

export const CAREER_BENEFITS: CareerBenefit[] = [
  {
    id: 'ben-hybrid',
    title: 'Flexible & Hybrid Work',
    description:
      `Work from our ${SITE_CONFIG.city} studio, remotely across ${SITE_CONFIG.country}, or in a hybrid schedule built around uninterrupted deep-focus hours.`,
    iconKey: 'hybrid',
  },
  {
    id: 'ben-pay',
    title: 'Competitive Compensation',
    description:
      'Fair, transparent pay benchmarked for both local excellence and international delivery, reviewed twice a year based on impact.',
    iconKey: 'pay',
  },
  {
    id: 'ben-learning',
    title: 'Learning & Certification Stipend',
    description:
      'Annual allowance covering technical courses, books, cloud certifications, design workshops, and industry conferences.',
    iconKey: 'learning',
  },
  {
    id: 'ben-health',
    title: 'Health & Paid Time Off',
    description:
      'Medical coverage alongside paid annual leave, national festival holidays in Nepal, and dedicated sick and personal days.',
    iconKey: 'health',
  },
  {
    id: 'ben-hardware',
    title: 'Modern Hardware & Tooling',
    description:
      'Reliable laptop setup, external display support, and licensed software including modern coding, design, and testing tools.',
    iconKey: 'hardware',
  },
  {
    id: 'ben-mentorship',
    title: 'Ownership & Mentorship',
    description:
      'Ship production web, mobile, and SaaS platforms directly alongside senior builders with candid code reviews and room to lead.',
    iconKey: 'mentorship',
  },
];

export const HIRING_STEPS: HiringStep[] = [
  {
    number: '01',
    title: 'Application Review',
    duration: '1–2 business days',
    description:
      'A hiring lead reads every submission personally—no automated keyword filters. We care most about shipped projects, clean thinking, and clear writing.',
    whatToExpect: 'Portfolio, GitHub, or case-study links reviewed directly by the team',
  },
  {
    number: '02',
    title: 'Intro Conversation',
    duration: '30 min · Video or in-person',
    description:
      'An honest two-way chat covering your past work, the kinds of systems you enjoy building, role expectations, and compensation alignment.',
    whatToExpect: 'Meet the engineering or design lead; zero trick questions',
  },
  {
    number: '03',
    title: 'Practical Collaboration Task',
    duration: 'Scoped take-home or pair session',
    description:
      'A focused, realistic exercise reflecting our day-to-day craft—never unpaid client production work and never obscure whiteboard riddles.',
    whatToExpect: 'Review your decisions together in a calm 45-minute walkthrough',
  },
  {
    number: '04',
    title: 'Final Chat & Written Offer',
    duration: 'Within 48 hours',
    description:
      'Speak with leadership about our roadmap, mentorship, and long-term growth. Selected candidates receive a clear written offer covering role scope and benefits.',
    whatToExpect: 'Transparent compensation, start date flexibility, and onboarding plan',
  },
];

export const CULTURE_PRINCIPLES: CulturePrinciple[] = [
  {
    number: '01',
    title: 'Ship real software, not slide decks',
    description:
      'We value working prototypes, measurable user outcomes, and maintainable codebases over lengthy status presentations or buzzwords.',
  },
  {
    number: '02',
    title: 'Async first, focused meetings only',
    description:
      'Clear written specs and sprint notes protect long stretches of maker time so everyone can do thoughtful engineering and design work.',
  },
  {
    number: '03',
    title: 'Honest scope & sustainable pace',
    description:
      'We set realistic estimates with clients instead of normalizing late-night crunch. Consistent quality beats burnout every time.',
  },
  {
    number: '04',
    title: 'Learn and improve in the open',
    description:
      'Post-mortems stay blameless, code reviews stay kind and specific, and everyone—junior or senior—gets a voice on architecture decisions.',
  },
];

// Editable open roles — update listings in src/data/careers.ts as hiring needs change
export const CAREER_ROLES: CareerRole[] = [
  {
    id: 'role-fullstack',
    title: 'Full-Stack Software Engineer',
    department: 'Engineering',
    type: 'Full-time',
    location: `Hybrid (${SITE_CONFIG.city}) / Remote`,
    experience: '2+ years',
    summary:
      'Build and maintain production SaaS platforms, web applications, and APIs using TypeScript, React, Node.js, and PostgreSQL or SQLite.',
    responsibilities: [
      'Architect clean frontend interfaces and strongly typed REST or GraphQL APIs.',
      'Collaborate directly with designers and clients during weekly sprint demos.',
      'Write maintainable tests, optimize queries, and ship via automated CI/CD pipelines.',
    ],
    requirements: [
      'Strong hands-on experience with TypeScript, React, and Node.js (Express or Next.js).',
      'Working fluency with relational databases, indexing, and Git pull-request workflows.',
      'Ability to communicate tradeoffs clearly in written English.',
    ],
  },
  {
    id: 'role-mobile',
    title: 'Mobile App Developer (Flutter / React Native)',
    department: 'Engineering',
    type: 'Full-time',
    location: `Hybrid (${SITE_CONFIG.city}) / Remote`,
    experience: '2+ years',
    summary:
      'Deliver smooth Android and iOS experiences for on-demand delivery, EdTech, and business operations products serving real daily users.',
    responsibilities: [
      'Implement responsive mobile screens, offline-aware caching, and push notifications.',
      'Integrate local and international payment gateways such as eSewa, Khalti, Fonepay, or Stripe.',
      'Coordinate Play Store and App Store builds, performance profiling, and release updates.',
    ],
    requirements: [
      'Proven apps shipped with Flutter or React Native in production.',
      'Comfort integrating REST APIs, state management, and native device permissions.',
      'Keen attention to mobile ergonomics, loading states, and low-bandwidth resilience.',
    ],
  },
  {
    id: 'role-designer',
    title: 'UI/UX & Product Designer',
    department: 'Design',
    type: 'Full-time',
    location: `Hybrid (${SITE_CONFIG.city}) / Remote`,
    experience: '1.5+ years',
    summary:
      'Craft accessible, editorial-grade interfaces, reusable Figma design systems, and crisp mobile-first workflows across web and mobile.',
    responsibilities: [
      'Turn product briefs into wireframes, interactive prototypes, and high-fidelity layouts.',
      'Maintain light and dark theme component libraries in close partnership with frontend engineers.',
      'Validate usability across desktop and smartphone viewports before engineering handoff.',
    ],
    requirements: [
      'A portfolio featuring real web or mobile product design decisions—not only visual shots.',
      'Fluency in Figma auto-layout, variants, typography hierarchy, and WCAG contrast standards.',
      'Comfort iterating quickly from direct team and user feedback.',
    ],
  },
  {
    id: 'role-qa',
    title: 'QA & Test Automation Engineer',
    department: 'Quality',
    type: 'Full-time',
    location: `Hybrid (${SITE_CONFIG.city}) / Remote`,
    experience: '1+ years',
    summary:
      'Protect release quality across web, mobile, and API layers through sharp exploratory testing and pragmatic automated test suites.',
    responsibilities: [
      'Design clear test plans covering edge cases, cross-browser layouts, and mobile viewports.',
      'Build repeatable regression checks using Playwright, Cypress, or API testing tools.',
      'Partner early with engineers to catch UX or data-integrity flaws before launch.',
    ],
    requirements: [
      'Methodical eye for detail and clear bug-reproduction writing.',
      'Hands-on familiarity with browser DevTools, Postman, and modern web applications.',
      'Interest or experience in automated end-to-end testing scripts.',
    ],
  },
  {
    id: 'role-seo-growth',
    title: 'Technical SEO & Growth Specialist',
    department: 'Growth',
    type: 'Full-time / Contract',
    location: 'Remote (Nepal)',
    experience: '1.5+ years',
    summary:
      'Help client platforms and regional digital products earn compounding organic visibility through technical audits, content structure, and analytics.',
    responsibilities: [
      'Audit Core Web Vitals, schema markup, canonical tags, and site architecture.',
      'Shape practical keyword strategies and clear landing-page briefs with product teams.',
      'Track conversion funnels and report honest, outcome-focused monthly metrics.',
    ],
    requirements: [
      'Experience with Google Search Console, GA4, and on-page/technical SEO fundamentals.',
      'Strong written clarity in English (Nepali language fluency is a strong plus).',
      'Collaborative mindset working alongside frontend developers.',
    ],
  },
];

export const CAREER_FAQS: CareerFaq[] = [
  {
    id: 'faq-remote',
    question: `Do I have to live in ${SITE_CONFIG.city} to apply?`,
    answer:
      `No. While our studio base is in ${SITE_CONFIG.address}, we collaborate smoothly with teammates working remotely across ${SITE_CONFIG.country}. Hybrid attendance is available whenever you are nearby.`,
  },
  {
    id: 'faq-internships',
    question: 'Do you accept fresh graduates or open applications?',
    answer:
      'Yes. Even if you do not see an exact title match above, send us an open application sharing projects you have built or contributed to. We regularly open mentorship-backed junior roles and internships.',
  },
  {
    id: 'faq-task',
    question: 'Are your practical tasks paid or used in client work?',
    answer:
      'Never used in client work. Our practical exercise is a compact, standalone prompt strictly designed to mirror real engineering or design thinking, kept intentionally brief to respect your time.',
  },
  {
    id: 'faq-stack',
    question: 'What tools and stack do teams work with daily?',
    answer:
      'Most products run on TypeScript, React, Next.js, Node.js, Python, Flutter, PostgreSQL/SQLite, Tailwind CSS, Figma, and modern edge hosting such as Cloudflare Pages, AWS, and Vercel.',
  },
  {
    id: 'faq-reapply',
    question: 'If I am not selected, can I reapply later?',
    answer:
      'Absolutely. We always aim to share constructive feedback after interviews, and many strong engineers join on a second conversation once a matching role or growth stage opens up.',
  },
];
