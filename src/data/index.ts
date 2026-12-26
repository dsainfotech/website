import { PROJECTS_DATA } from './projects';
import { SERVICES_DATA } from './services';
import { INDUSTRIES_DATA } from './industries';
import { CAREER_ROLES } from './careers';

// Single Source of Truth barrel for website configuration, entities, and derived counts
export { SITE_CONFIG, getMailtoHref, getTelHref } from '../config/site';

export {
  COMPANY_INFO,
  COMPANY_JOURNEY,
  COMPANY_VALUES,
  CORE_DISCIPLINES,
  DELIVERY_PHASES,
  ENGAGEMENT_MODELS,
  SOLUTIONS_DATA,
  STATS_DATA,
  TECH_STACK_GROUPS,
} from './company';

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

export { INDUSTRIES_DATA } from './industries';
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
  industryCount: INDUSTRIES_DATA.length,
  openRoleCount: CAREER_ROLES.length,
} as const;
