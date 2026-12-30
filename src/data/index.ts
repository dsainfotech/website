import { PROJECTS_DATA } from './projects';
import { SERVICES_DATA } from './services';
import { CAREER_ROLES } from './careers';

// Single Source of Truth barrel for website configuration, entities, and derived counts
export { CONTACT_DETAILS, SITE_CONFIG, getMailtoHref, getTelHref } from '../config/site';
export { buildAreaServedSchema } from '../config/contact';

export {
  COMPANY_INFO,
  COMPANY_JOURNEY,
  COMPANY_VALUES,
  CORE_DISCIPLINES,
  DELIVERY_PHASES,
  ENGAGEMENT_MODELS,
  SERVICE_RELATED_PROJECTS,
  SERVICE_SEO_TITLES,
  SOLUTIONS_DATA,
  STATS_DATA,
  STUDIO_FACTS,
  STUDIO_STANDARDS,
  TEAM_SQUADS,
  TECH_CATALOG,
  TECH_CATALOG_CATEGORIES,
  TECH_STACK_GROUPS,
  VERIFIED_INDUSTRIES_SERVED,
} from './company';
export type { TeamRoleGroup } from './company';

export {
  PROJECT_CATEGORIES,
  PROJECTS_DATA,
  getFeaturedProjects,
  getOtherProjects,
  getProjectBySlug,
  getProjectsByCategory,
} from './projects';

export {
  SERVICE_CATEGORIES,
  SERVICES_DATA,
  getFeaturedServices,
  getRelatedServices,
  getServiceBySlug,
  getServicesByCategory,
} from './services';

export { DOMAINS_FOR_SALE } from './domains';
export type { DomainForSale } from './domains';
export { GENERAL_FAQS } from './faqs';
export { TESTIMONIALS_DATA } from './testimonials';

export {
  CAREER_BENEFITS,
  CAREER_DEPARTMENTS,
  CAREER_FAQS,
  CAREER_HIGHLIGHTS,
  CAREER_ROLES,
  CULTURE_PRINCIPLES,
  HIRING_STEPS,
} from './careers';
export type {
  CareerBenefit,
  CareerDepartment,
  CareerFaq,
  CareerRole,
  CulturePrinciple,
  HiringStep,
} from './careers';

export const SITE_METRICS = {
  projectCount: PROJECTS_DATA.length,
  serviceCount: SERVICES_DATA.length,
  openRoleCount: CAREER_ROLES.length,
} as const;
