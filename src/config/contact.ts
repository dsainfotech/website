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

export const NEPAL_SERVICE_AREAS = [
  'Birgunj',
  'Parsa District',
  'Bara',
  'Narayani',
  'Janakpur',
  'Madhesh Province',
  'Madhesh Pradesh',
  'Kathmandu',
  'Pokhara',
  'Nepal',
] as const;

export const INDIA_SERVICE_AREAS = [
  'Bengaluru',
  'Bangalore',
  'Karnataka',
  'Delhi',
  'Mumbai',
  'Hyderabad',
  'Chennai',
  'Lucknow',
  'Patna',
  'India',
] as const;

/**
 * Single source of truth for all DSA Infotech contact details,
 * office location, regional service areas (Nepal & India), and official social profiles.
 *
 * Headquarters is strictly Birgunj, Parsa, Madhesh Province, Nepal.
 * Additional Nepal and India cities represent remote/cross-border service coverage—
 * never fabricated physical branch offices.
 */
export const CONTACT_DETAILS = {
  // Direct contact
  email: 'hello@dsainfotech.com',
  phone: '+977 51-000000',
  phonePlaceholder: '+977 980-0000000',
  availableLanguages: ['en', 'ne'] as const,

  // Headquarters location & address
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
  expandedServiceAreaLine:
    'Birgunj, Parsa, Bara, Narayani, Janakpur, Madhesh Province (Madhesh Pradesh), Kathmandu, Pokhara (Nepal); Bengaluru, Delhi, Mumbai, Hyderabad, Chennai, Lucknow, Patna (India); and worldwide',

  // Structured service areas
  nepalServiceAreas: NEPAL_SERVICE_AREAS,
  indiaServiceAreas: INDIA_SERVICE_AREAS,

  // Full areaServed list (used in JSON-LD, llms.txt, llms-full.txt, ard.json)
  areaServed: [
    ...NEPAL_SERVICE_AREAS,
    ...INDIA_SERVICE_AREAS,
    'Worldwide',
  ] as const,

  // Focused regions for concise page-level keyword metadata
  localSeoRegions: [
    CITY,
    DISTRICT,
    'Bara',
    LEGACY_REGION,
    'Janakpur',
    REGION,
    REGION_ALT,
    'Kathmandu',
    'Pokhara',
    COUNTRY,
    'Bengaluru',
    'India',
  ] as const,

  // Official social profiles & handles
  twitterHandle: '@DSAInfotech',
  socials: [
    { label: 'GitHub', href: 'https://github.com/dsainfotech', handle: 'dsainfotech' },
    { label: 'Instagram', href: 'https://www.instagram.com/dsainfotech/', handle: 'dsainfotech' },
    { label: 'X / Twitter', href: 'https://x.com/DSAInfotech', handle: '@DSAInfotech' },
  ] as readonly SocialProfile[],
} as const;

export function buildAreaServedSchema() {
  return [
    { '@type': 'City', name: 'Birgunj' },
    { '@type': 'AdministrativeArea', name: 'Parsa District' },
    { '@type': 'AdministrativeArea', name: 'Bara District' },
    { '@type': 'AdministrativeArea', name: 'Narayani' },
    { '@type': 'City', name: 'Janakpur' },
    { '@type': 'AdministrativeArea', name: 'Madhesh Province', alternateName: 'Madhesh Pradesh' },
    { '@type': 'City', name: 'Kathmandu' },
    { '@type': 'City', name: 'Pokhara' },
    { '@type': 'Country', name: 'Nepal' },
    { '@type': 'City', name: 'Bengaluru', alternateName: 'Bangalore' },
    { '@type': 'AdministrativeArea', name: 'Karnataka' },
    { '@type': 'City', name: 'Delhi' },
    { '@type': 'City', name: 'Mumbai' },
    { '@type': 'City', name: 'Hyderabad' },
    { '@type': 'City', name: 'Chennai' },
    { '@type': 'City', name: 'Lucknow' },
    { '@type': 'City', name: 'Patna' },
    { '@type': 'Country', name: 'India' },
    { '@type': 'Place', name: 'Worldwide' },
  ];
}

export const getTelHref = (phone: string = CONTACT_DETAILS.phone): string =>
  `tel:${phone.replace(/[^+\d]/g, '')}`;

export const getMailtoHref = (
  subject?: string,
  email: string = CONTACT_DETAILS.email,
): string =>
  subject ? `mailto:${email}?subject=${encodeURIComponent(subject)}` : `mailto:${email}`;
