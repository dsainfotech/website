import heroEditorialPhoto from '../assets/images/studio_hero_editorial.webp';
import aboutWorkspacePhoto from '../assets/images/studio_about_workspace.webp';
import { CONTACT_DETAILS, getMailtoHref, getTelHref } from './contact';

const SITE_URL = 'https://dsainfotech.com';
const BRAND_NAME = 'DSA Infotech';
const LEGAL_NAME = `${BRAND_NAME} Pvt. Ltd.`;
const { city: CITY, district: DISTRICT, region: REGION, country: COUNTRY, shortLocation: SHORT_LOCATION, address: FULL_ADDRESS } = CONTACT_DETAILS;

export const SITE_CONFIG = {
  // Brand & Identity
  name: BRAND_NAME,
  legalName: LEGAL_NAME,
  url: SITE_URL,
  defaultLocale: 'en_US',
  language: 'en',
  tagline: "Your Technology Partner for Building What's Next.",
  defaultTitle: `${BRAND_NAME} – Software Engineering, SaaS & IT Solutions`,
  defaultDescription: `Partner with ${BRAND_NAME} in ${CONTACT_DETAILS.regionalLocation} for custom software, SaaS products, mobile apps, websites, and SEO built to scale.`,
  companyDescription: `${BRAND_NAME} designs, engineers, and scales custom software, SaaS platforms, web applications, mobile apps, and cloud infrastructure for ambitious teams worldwide.`,
  shortLocation: SHORT_LOCATION,
  city: CITY,
  district: DISTRICT,
  region: REGION,
  country: COUNTRY,
  address: FULL_ADDRESS,
  availability: `Headquartered in ${SHORT_LOCATION}`,
  heroAudienceLine: `${SHORT_LOCATION} · Startups · Growing Businesses · Enterprises`,

  // Contact (sourced from src/config/contact.ts)
  email: CONTACT_DETAILS.email,
  phone: CONTACT_DETAILS.phone,
  phonePlaceholder: CONTACT_DETAILS.phonePlaceholder,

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
    heroImage: heroEditorialPhoto,
    aboutImage: aboutWorkspacePhoto,
  },

  // Social Profiles (sourced from src/config/contact.ts)
  socials: CONTACT_DETAILS.socials,

  // Canonical Routes & Navigation
  routes: {
    home: '/',
    about: '/about',
    services: '/services',
    solutions: '/solutions',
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

export { CONTACT_DETAILS, getTelHref, getMailtoHref };
