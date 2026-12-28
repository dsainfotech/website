import heroEngineeringVisual from '../assets/images/hero_engineering_visual.webp';

const SITE_URL = 'https://dsainfotech.com';
const BRAND_NAME = 'DSA Infotech';
const LEGAL_NAME = `${BRAND_NAME} LLC`;
const EMAIL = 'hello@dsainfotech.dev';
const PHONE = '+977 51-000000';
const CITY = 'Birgunj';
const DISTRICT = 'Parsa';
const REGION = 'Madhesh Province';
const COUNTRY = 'Nepal';
const COUNTRY_CODE = 'NP';
const TIMEZONE = 'NPT, UTC+5:45';
const SHORT_LOCATION = `${CITY}, ${COUNTRY}`;
const FULL_ADDRESS = `${CITY}, ${DISTRICT}, ${REGION}, ${COUNTRY}`;

export const SITE_CONFIG = {
  // Brand & Identity
  name: BRAND_NAME,
  legalName: LEGAL_NAME,
  url: SITE_URL,
  defaultLocale: 'en_US',
  language: 'en',
  tagline: "Your Technology Partner for Building What's Next.",
  defaultTitle: `${BRAND_NAME} – Software Engineering & Digital Solutions`,
  defaultDescription: `Partner with ${BRAND_NAME} in ${SHORT_LOCATION} for custom websites, mobile apps, SaaS platforms, AI tools, and cloud systems built to scale.`,
  companyDescription: `${BRAND_NAME} designs, engineers, and scales custom software, SaaS platforms, web applications, mobile apps, and cloud infrastructure for ambitious teams worldwide.`,
  shortLocation: SHORT_LOCATION,
  city: CITY,
  district: DISTRICT,
  region: REGION,
  country: COUNTRY,
  countryCode: COUNTRY_CODE,
  address: FULL_ADDRESS,
  timezone: TIMEZONE,
  availability: `Headquartered in ${SHORT_LOCATION} · Serving ${COUNTRY} & clients worldwide (${TIMEZONE})`,
  heroAudienceLine: `${SHORT_LOCATION} · Startups · Growing Businesses · Enterprises · Worldwide Delivery`,
  areaServed: [COUNTRY_CODE, 'IN', 'Worldwide'] as string[],
  availableLanguages: ['English', 'Nepali', 'Hindi'] as string[],

  // Contact
  email: EMAIL,
  phone: PHONE,
  phonePlaceholder: '+977 980-0000000',

  // Media Assets (single canonical paths)
  assets: {
    logo: '/icon-512.png',
    logoMark: '/logo-mark.svg',
    logoLight: '/logo.svg',
    logoDark: '/logo-dark.svg',
    faviconSvg: '/favicon.svg',
    faviconIco: '/favicon.ico',
    appleTouchIcon: '/apple-touch-icon.png',
    manifest: '/site.webmanifest',
    ogImage: '/og-image.jpg',
    heroImage: heroEngineeringVisual,
  },

  // Social Profiles
  socials: [
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'X / Twitter', href: 'https://x.com' },
  ],

  // Canonical Routes & Navigation
  routes: {
    home: '/',
    about: '/about',
    services: '/services',
    solutions: '/solutions',
    industries: '/industries',
    portfolio: '/portfolio',
    careers: '/careers',
    contact: '/contact',
    quote: '/get-a-quote',
    privacy: '/privacy-policy',
    terms: '/terms-and-conditions',
    admin: '/admin',
  },

  headerNavLinks: [
    { label: 'Solutions', to: '/solutions' },
    { label: 'Industries', to: '/industries' },
    { label: 'Portfolio', to: '/portfolio' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ],

  footerCompanyLinks: [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Careers', to: '/careers' },
    { label: 'Solutions', to: '/solutions' },
    { label: 'Portfolio', to: '/portfolio' },
    { label: 'Contact', to: '/contact' },
    { label: 'Get a Quote', to: '/get-a-quote' },
    { label: 'Dashboard', to: '/admin' },
  ],

  // Display Limits
  limits: {
    homeFeaturedProjects: 6,
    homeFeaturedServices: 6,
    homeFaqs: 6,
    footerServices: 6,
    footerIndustries: 8,
    mobilePopularServices: 8,
    relatedProjects: 3,
  },

  // Legal & Publishing Metadata
  legal: {
    effectiveDate: 'December 25, 2026',
    isoDate: '2026-12-25',
    governingLaw: `laws of ${COUNTRY}`,
    jurisdiction: `competent courts in ${DISTRICT} District (${CITY}), ${REGION}, ${COUNTRY}`,
    openApplicationLabel: 'General / Open Application',
  },

  // Shared Form Options
  forms: {
    budgetOptions: [
      'Under $10,000',
      '$10,000 – $25,000',
      '$25,000 – $50,000',
      '$50,000 – $100,000',
      '$100,000+',
      'Still defining budget',
    ],
    timelineOptions: [
      'Immediate (within 2 weeks)',
      '1 – 2 months',
      '3 – 6 months',
      '6+ months / phased',
      'Exploratory planning',
    ],
    preferredContactMethods: ['Email', 'Phone', 'Video Call'] as const,
  },

  // Default Final CTA Copy
  cta: {
    defaultTitle: "Have an Idea? Let's Turn It Into Reality.",
    defaultDescription:
      "Whether you're launching a startup, modernizing your business, or building the next big digital product, our team is ready to help.",
    primaryLabel: 'Start Your Project',
    secondaryLabel: 'Schedule a Consultation',
  },

  // Shared Schema IDs (derived from SITE_URL)
  schemaIds: {
    organization: `${SITE_URL}/#organization`,
    website: `${SITE_URL}/#website`,
  },
} as const;

export const getTelHref = (phone: string = SITE_CONFIG.phone): string =>
  `tel:${phone.replace(/[^+\d]/g, '')}`;

export const getMailtoHref = (subject?: string, email: string = SITE_CONFIG.email): string =>
  subject ? `mailto:${email}?subject=${encodeURIComponent(subject)}` : `mailto:${email}`;
