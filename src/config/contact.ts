export interface SocialProfile {
  label: string;
  href: string;
  handle?: string;
}

const CITY = 'Birgunj';
const DISTRICT = 'Parsa';
const LEGACY_REGION = 'Narayani';
const REGION = 'Madhesh Province';
const REGION_ALT = 'Madhesh Pradesh';
const COUNTRY = 'Nepal';
const COUNTRY_CODE = 'NP';

/**
 * Single source of truth for all DSA Infotech contact details,
 * office location, regional service areas, and official social profiles.
 *
 * Updating values here automatically updates the UI, forms, legal pages,
 * JSON-LD structured data, meta tags (dev & build), llms.txt, llms-full.txt,
 * and .well-known/ard.json.
 */
export const CONTACT_DETAILS = {
  // Direct contact
  email: 'hello@dsainfotech.com',
  phone: '+977 51-000000',
  phonePlaceholder: '+977 980-0000000',
  availableLanguages: ['en', 'ne'] as const,

  // Office location & address
  city: CITY,
  district: DISTRICT,
  legacyRegion: LEGACY_REGION,
  region: REGION,
  regionAlt: REGION_ALT,
  country: COUNTRY,
  countryCode: COUNTRY_CODE,
  geoRegion: 'NP-P2',
  shortLocation: `${CITY}, ${COUNTRY}`,
  regionalLocation: `${CITY}, ${REGION}, ${COUNTRY}`,
  address: `${CITY}, ${DISTRICT}, ${REGION}, ${COUNTRY}`,
  addressWithAlt: `${CITY}, ${DISTRICT}, ${REGION} (${REGION_ALT}), ${COUNTRY}`,
  serviceAreaLine: `${CITY}, ${DISTRICT}, ${LEGACY_REGION}, ${REGION} (${REGION_ALT}), ${COUNTRY} & worldwide`,

  // Service areas (used in JSON-LD, llms.txt, llms-full.txt, ard.json)
  areaServed: [
    CITY,
    `${DISTRICT} District`,
    LEGACY_REGION,
    REGION,
    REGION_ALT,
    COUNTRY,
    'Worldwide',
  ] as const,

  localSeoRegions: [
    CITY,
    DISTRICT,
    LEGACY_REGION,
    REGION,
    REGION_ALT,
    COUNTRY,
  ] as const,

  // Official social profiles & handles
  twitterHandle: '@DSAInfotech',
  socials: [
    { label: 'GitHub', href: 'https://github.com/dsainfotech', handle: 'dsainfotech' },
    { label: 'Instagram', href: 'https://www.instagram.com/dsainfotech/', handle: 'dsainfotech' },
    { label: 'X / Twitter', href: 'https://x.com/DSAInfotech', handle: '@DSAInfotech' },
  ] as readonly SocialProfile[],
} as const;

export const getTelHref = (phone: string = CONTACT_DETAILS.phone): string =>
  `tel:${phone.replace(/[^+\d]/g, '')}`;

export const getMailtoHref = (
  subject?: string,
  email: string = CONTACT_DETAILS.email,
): string =>
  subject ? `mailto:${email}?subject=${encodeURIComponent(subject)}` : `mailto:${email}`;
