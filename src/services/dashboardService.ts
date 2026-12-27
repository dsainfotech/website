import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  ApplicationStatus,
  ContactStatus,
  EnquiryStatus,
  generateDocId,
  generateRefCode,
  RoleDepartment,
  VALIDATION_LIMITS,
} from '../config/validation';
import {
  CareerApplicationPayload,
  ContactSubmissionPayload,
  QuoteSubmissionPayload,
} from '../types';
import { CAREER_ROLES } from '../data';

export interface EnquiryRecord {
  id: string;
  refCode: string;
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  serviceRequired: string;
  budgetRange: string;
  timeline: string;
  preferredContact: 'Email' | 'Phone' | 'Video Call';
  description: string;
  status: EnquiryStatus;
  notes?: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface ContactRecord {
  id: string;
  refCode: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: ContactStatus;
  notes?: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface CareerApplicationRecord {
  id: string;
  refCode: string;
  fullName: string;
  email: string;
  phone?: string;
  role: string;
  portfolioUrl?: string;
  message: string;
  status: ApplicationStatus;
  notes?: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface OpenRoleRecord {
  id: string;
  title: string;
  department: RoleDepartment;
  type: string;
  location: string;
  experience: string;
  summary: string;
  active: boolean;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface AdminUserRecord {
  id: string;
  uid: string;
  email: string;
  displayName: string;
  role: 'admin';
  createdAt: Date | null;
}

function toDate(value: unknown): Date | null {
  if (value instanceof Timestamp) return value.toDate();
  if (value instanceof Date) return value;
  return null;
}

function clamp(value: string, max: number): string {
  return value.trim().slice(0, max);
}

// -----------------------------------------------------------------------------
// Public form submissions (strictly match firestore.rules create invariants)
// -----------------------------------------------------------------------------
export async function createEnquirySubmission(payload: QuoteSubmissionPayload) {
  const id = generateDocId('enq');
  const refCode = generateRefCode('ENQ');
  const path = `enquiries/${id}`;
  const docData = {
    refCode,
    fullName: clamp(payload.fullName, VALIDATION_LIMITS.fullName.max),
    email: clamp(payload.email, VALIDATION_LIMITS.email.max),
    phone: clamp(payload.phone, VALIDATION_LIMITS.phone.max),
    companyName: clamp(payload.companyName, VALIDATION_LIMITS.companyName.max),
    serviceRequired: clamp(payload.serviceRequired, VALIDATION_LIMITS.serviceRequired.max),
    budgetRange: clamp(payload.budgetRange, VALIDATION_LIMITS.budgetRange.max),
    timeline: clamp(payload.timeline, VALIDATION_LIMITS.timeline.max),
    preferredContact: payload.preferredContact,
    description: clamp(payload.description, VALIDATION_LIMITS.message.max),
    status: 'new' as const,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'enquiries', id), docData);
    return { id, refCode };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function createContactSubmission(payload: ContactSubmissionPayload) {
  const id = generateDocId('cnt');
  const refCode = generateRefCode('CNT');
  const path = `contacts/${id}`;
  const docData: Record<string, unknown> = {
    refCode,
    name: clamp(payload.name, VALIDATION_LIMITS.fullName.max),
    email: clamp(payload.email, VALIDATION_LIMITS.email.max),
    subject: clamp(payload.subject, VALIDATION_LIMITS.subject.max),
    message: clamp(payload.message, VALIDATION_LIMITS.message.max),
    status: 'new' as const,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (payload.phone && payload.phone.trim().length > 0) {
    docData.phone = clamp(payload.phone, VALIDATION_LIMITS.phone.max);
  }

  try {
    await setDoc(doc(db, 'contacts', id), docData);
    return { id, refCode };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function createCareerApplicationSubmission(payload: CareerApplicationPayload) {
  const id = generateDocId('app');
  const refCode = generateRefCode('APP');
  const path = `career_applications/${id}`;
  const docData: Record<string, unknown> = {
    refCode,
    fullName: clamp(payload.fullName, VALIDATION_LIMITS.fullName.max),
    email: clamp(payload.email, VALIDATION_LIMITS.email.max),
    role: clamp(payload.role, VALIDATION_LIMITS.role.max),
    message: clamp(payload.message, VALIDATION_LIMITS.message.max),
    status: 'new' as const,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (payload.phone && payload.phone.trim().length > 0) {
    docData.phone = clamp(payload.phone, VALIDATION_LIMITS.phone.max);
  }
  if (payload.portfolioUrl && payload.portfolioUrl.trim().length > 0) {
    const normalizedUrl = payload.portfolioUrl
      .trim()
      .replace(/^https?:\/\//i, (scheme) => scheme.toLowerCase());
    docData.portfolioUrl = clamp(normalizedUrl, VALIDATION_LIMITS.portfolioUrl.max);
  }

  try {
    await setDoc(doc(db, 'career_applications', id), docData);
    return { id, refCode };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// -----------------------------------------------------------------------------
// Admin Queries (bounded with limit)
// -----------------------------------------------------------------------------
export async function fetchEnquiries(maxItems = 100): Promise<EnquiryRecord[]> {
  const path = 'enquiries';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(maxItems));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        refCode: String(data.refCode ?? ''),
        fullName: String(data.fullName ?? ''),
        email: String(data.email ?? ''),
        phone: String(data.phone ?? ''),
        companyName: String(data.companyName ?? ''),
        serviceRequired: String(data.serviceRequired ?? ''),
        budgetRange: String(data.budgetRange ?? ''),
        timeline: String(data.timeline ?? ''),
        preferredContact: (data.preferredContact ?? 'Email') as EnquiryRecord['preferredContact'],
        description: String(data.description ?? ''),
        status: (data.status ?? 'new') as EnquiryStatus,
        notes: typeof data.notes === 'string' ? data.notes : '',
        createdAt: toDate(data.createdAt),
        updatedAt: toDate(data.updatedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateEnquiry(
  id: string,
  updates: { status?: EnquiryStatus; notes?: string }
) {
  const path = `enquiries/${id}`;
  const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
  if (updates.status !== undefined) payload.status = updates.status;
  if (updates.notes !== undefined) payload.notes = clamp(updates.notes, VALIDATION_LIMITS.notes.max);

  try {
    await updateDoc(doc(db, 'enquiries', id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteEnquiry(id: string) {
  const path = `enquiries/${id}`;
  try {
    await deleteDoc(doc(db, 'enquiries', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchContacts(maxItems = 100): Promise<ContactRecord[]> {
  const path = 'contacts';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(maxItems));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        refCode: String(data.refCode ?? ''),
        name: String(data.name ?? ''),
        email: String(data.email ?? ''),
        phone: typeof data.phone === 'string' ? data.phone : '',
        subject: String(data.subject ?? ''),
        message: String(data.message ?? ''),
        status: (data.status ?? 'new') as ContactStatus,
        notes: typeof data.notes === 'string' ? data.notes : '',
        createdAt: toDate(data.createdAt),
        updatedAt: toDate(data.updatedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateContact(
  id: string,
  updates: { status?: ContactStatus; notes?: string }
) {
  const path = `contacts/${id}`;
  const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
  if (updates.status !== undefined) payload.status = updates.status;
  if (updates.notes !== undefined) payload.notes = clamp(updates.notes, VALIDATION_LIMITS.notes.max);

  try {
    await updateDoc(doc(db, 'contacts', id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteContact(id: string) {
  const path = `contacts/${id}`;
  try {
    await deleteDoc(doc(db, 'contacts', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchCareerApplications(maxItems = 100): Promise<CareerApplicationRecord[]> {
  const path = 'career_applications';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(maxItems));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        refCode: String(data.refCode ?? ''),
        fullName: String(data.fullName ?? ''),
        email: String(data.email ?? ''),
        phone: typeof data.phone === 'string' ? data.phone : '',
        role: String(data.role ?? ''),
        portfolioUrl: typeof data.portfolioUrl === 'string' ? data.portfolioUrl : '',
        message: String(data.message ?? ''),
        status: (data.status ?? 'new') as ApplicationStatus,
        notes: typeof data.notes === 'string' ? data.notes : '',
        createdAt: toDate(data.createdAt),
        updatedAt: toDate(data.updatedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateCareerApplication(
  id: string,
  updates: { status?: ApplicationStatus; notes?: string }
) {
  const path = `career_applications/${id}`;
  const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
  if (updates.status !== undefined) payload.status = updates.status;
  if (updates.notes !== undefined) payload.notes = clamp(updates.notes, VALIDATION_LIMITS.notes.max);

  try {
    await updateDoc(doc(db, 'career_applications', id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteCareerApplication(id: string) {
  const path = `career_applications/${id}`;
  try {
    await deleteDoc(doc(db, 'career_applications', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// -----------------------------------------------------------------------------
// Open Roles Management
// -----------------------------------------------------------------------------
export async function fetchOpenRolesAdmin(maxItems = 50): Promise<OpenRoleRecord[]> {
  const path = 'open_roles';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(maxItems));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        title: String(data.title ?? ''),
        department: (data.department ?? 'Engineering') as RoleDepartment,
        type: String(data.type ?? 'Full-time'),
        location: String(data.location ?? ''),
        experience: String(data.experience ?? ''),
        summary: String(data.summary ?? ''),
        active: Boolean(data.active),
        createdAt: toDate(data.createdAt),
        updatedAt: toDate(data.updatedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchActiveOpenRolesPublic(): Promise<OpenRoleRecord[]> {
  const path = 'open_roles';
  try {
    const q = query(collection(db, path), where('active', '==', true), limit(30));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        title: String(data.title ?? ''),
        department: (data.department ?? 'Engineering') as RoleDepartment,
        type: String(data.type ?? 'Full-time'),
        location: String(data.location ?? ''),
        experience: String(data.experience ?? ''),
        summary: String(data.summary ?? ''),
        active: Boolean(data.active),
        createdAt: toDate(data.createdAt),
        updatedAt: toDate(data.updatedAt),
      };
    });
  } catch {
    return [];
  }
}

export async function saveOpenRole(
  input: {
    id?: string;
    isNew?: boolean;
    title: string;
    department: RoleDepartment;
    type: string;
    location: string;
    experience: string;
    summary: string;
    active: boolean;
  }
): Promise<string> {
  const id = input.id || generateDocId('role');
  const shouldCreate = Boolean(input.isNew || !input.id);
  const path = `open_roles/${id}`;
  try {
    if (!shouldCreate) {
      await updateDoc(doc(db, 'open_roles', id), {
        title: clamp(input.title, VALIDATION_LIMITS.roleTitle.max),
        department: input.department,
        type: clamp(input.type, VALIDATION_LIMITS.roleType.max),
        location: clamp(input.location, VALIDATION_LIMITS.roleLocation.max),
        experience: clamp(input.experience, VALIDATION_LIMITS.roleExperience.max),
        summary: clamp(input.summary, VALIDATION_LIMITS.roleSummary.max),
        active: input.active,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'open_roles', id), {
        title: clamp(input.title, VALIDATION_LIMITS.roleTitle.max),
        department: input.department,
        type: clamp(input.type, VALIDATION_LIMITS.roleType.max),
        location: clamp(input.location, VALIDATION_LIMITS.roleLocation.max),
        experience: clamp(input.experience, VALIDATION_LIMITS.roleExperience.max),
        summary: clamp(input.summary, VALIDATION_LIMITS.roleSummary.max),
        active: input.active,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, shouldCreate ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function toggleOpenRoleActive(id: string, active: boolean) {
  const path = `open_roles/${id}`;
  try {
    await updateDoc(doc(db, 'open_roles', id), {
      active,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteOpenRole(id: string) {
  const path = `open_roles/${id}`;
  try {
    await deleteDoc(doc(db, 'open_roles', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function seedDefaultRolesFromSite() {
  for (const role of CAREER_ROLES) {
    await saveOpenRole({
      id: role.id,
      isNew: true,
      title: role.title,
      department: role.department,
      type: role.type,
      location: role.location,
      experience: role.experience,
      summary: role.summary,
      active: true,
    });
  }
}

// -----------------------------------------------------------------------------
// Admin Team Registry
// -----------------------------------------------------------------------------
export async function fetchAdmins(): Promise<AdminUserRecord[]> {
  const path = 'admins';
  try {
    const q = query(collection(db, path), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        uid: String(data.uid ?? d.id),
        email: String(data.email ?? ''),
        displayName: String(data.displayName ?? ''),
        role: 'admin',
        createdAt: toDate(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function addAdminUser(input: { uid: string; email: string; displayName: string }) {
  const cleanUid = input.uid.trim();
  const path = `admins/${cleanUid}`;
  try {
    await setDoc(doc(db, 'admins', cleanUid), {
      uid: cleanUid,
      email: clamp(input.email, VALIDATION_LIMITS.email.max),
      displayName: clamp(input.displayName, VALIDATION_LIMITS.fullName.max),
      role: 'admin',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeAdminUser(uid: string) {
  const path = `admins/${uid}`;
  try {
    await deleteDoc(doc(db, 'admins', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// -----------------------------------------------------------------------------
// Explicit user-triggered CSV Export
// -----------------------------------------------------------------------------
export function exportToCsv(filename: string, headers: string[], rows: (string | number | null | undefined)[][]) {
  const escapeCell = (cell: string | number | null | undefined) => {
    const str = String(cell ?? '');
    if (/[",\n\r]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const csv = [headers.map(escapeCell).join(','), ...rows.map((r) => r.map(escapeCell).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function formatShortDate(date: Date | null): string {
  if (!date) return '—';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function formatDateTime(date: Date | null): string {
  if (!date) return '—';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}
