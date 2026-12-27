export const VALIDATION_LIMITS = {
  refCode: { min: 4, max: 32, pattern: /^[A-Z0-9_-]+$/ },
  fullName: { min: 2, max: 120 },
  email: { min: 5, max: 180, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  phone: { minRequired: 7, max: 40 },
  companyName: { min: 2, max: 140 },
  serviceRequired: { min: 2, max: 120 },
  budgetRange: { min: 2, max: 80 },
  timeline: { min: 2, max: 80 },
  subject: { min: 3, max: 160 },
  role: { min: 2, max: 140 },
  portfolioUrl: { max: 300, pattern: /^https?:\/\/.+/ },
  message: { minContact: 15, minLong: 20, max: 3000 },
  notes: { max: 2000 },
  displayName: { min: 1, max: 120 },
  adminUid: { min: 1, max: 128, pattern: /^[a-zA-Z0-9_-]+$/ },
  roleTitle: { min: 2, max: 140 },
  roleType: { min: 2, max: 60 },
  roleLocation: { min: 2, max: 120 },
  roleExperience: { min: 1, max: 60 },
  roleSummary: { min: 10, max: 600 },
} as const;

export const BOOTSTRAPPED_ADMIN_EMAIL = 'imayubalam@gmail.com';

export const ENQUIRY_STATUSES = ['new', 'reviewing', 'quoted', 'won', 'archived'] as const;
export const CONTACT_STATUSES = ['new', 'in_progress', 'replied', 'archived'] as const;
export const APPLICATION_STATUSES = ['new', 'reviewing', 'shortlisted', 'rejected', 'hired'] as const;
export const ROLE_DEPARTMENTS = ['Engineering', 'Design', 'Quality', 'Growth'] as const;

export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];
export type ContactStatus = (typeof CONTACT_STATUSES)[number];
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];
export type RoleDepartment = (typeof ROLE_DEPARTMENTS)[number];

export function generateRefCode(prefix: string): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-6);
  const rand = Math.random().toString(36).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4).padEnd(4, '0');
  return `${prefix}-${stamp}-${rand}`.slice(0, VALIDATION_LIMITS.refCode.max);
}

export function generateDocId(prefix: string): string {
  const ts = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${ts}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 120);
}
