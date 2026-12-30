export type ServiceCategory =
  | 'Engineering & Products'
  | 'Growth & Digital'
  | 'Enterprise & Custom'
  | 'Cloud & Infrastructure';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: ServiceCategory;
  iconName: string;
  summary: string;
  heroHeadline: string;
  introduction: string;
  capabilities: string[];
  problemsWeSolve: { title: string; description: string }[];
  approach: string[];
  keyFeatures: { title: string; description: string }[];
  benefits: string[];
  technologies: string[];
  process: ServiceProcessStep[];
  relatedSlugs: string[];
  faqs: ServiceFaq[];
  featured?: boolean;
}

export type ProjectCategory =
  | 'All'
  | 'On-Demand & Delivery'
  | 'SaaS & AI'
  | 'Education & EdTech'
  | 'News & Media'
  | 'Web & Business';

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  domain: string;
  liveUrl: string;
  category: Exclude<ProjectCategory, 'All'>;
  location: string;
  client: string;
  shortDescription: string;
  fullOverview: string;
  challenge: string;
  solution: string;
  highlights: { title: string; detail: string }[];
  technologies: string[];
  image: string;
  imageFit?: 'cover' | 'contain';
  imageBg?: string;
  ogSource?: 'fetched' | 'generated';
  visualAccent: 'electric' | 'cyan' | 'violet' | 'slate';
  featured?: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  review: string;
  outcome: string;
  rating: number;
  initials: string;
  projectSlug?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface StatMetric {
  id: string;
  label: string;
  value: number;
  suffix: string;
  note: string;
}

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface TechStackGroup {
  number: string;
  category: string;
  summary: string;
  items: string[];
}

export type TechCatalogCategory =
  | 'Frontend'
  | 'Backend & APIs'
  | 'Mobile'
  | 'Database & Cloud'
  | 'Design & CMS';

export interface TechCatalogItem {
  name: string;
  category: TechCatalogCategory;
  iconClass: string;
  hoverBgClass: string;
}

export interface EngagementModel {
  number: string;
  title: string;
  cadence: string;
  bestFor: string;
  description: string;
  included: string[];
}

export interface ContactSubmissionPayload {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface QuoteSubmissionPayload {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  serviceRequired: string;
  budgetRange: string;
  timeline: string;
  preferredContact: 'Email' | 'Phone' | 'Video Call';
  description: string;
}

export interface CareerApplicationPayload {
  fullName: string;
  email: string;
  phone?: string;
  role: string;
  portfolioUrl?: string;
  message: string;
}

export interface ApiSubmissionResponse {
  id: string;
  status: 'received';
  message: string;
  submittedAt: string;
}

