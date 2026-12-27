import {
  ApplicationStatus,
  ContactStatus,
  EnquiryStatus,
  RoleDepartment,
} from "../config/validation";
import { baseApi } from "./baseApi";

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
  preferredContact: "Email" | "Phone" | "Video Call";
  description: string;
  status: EnquiryStatus;
  notes?: string;
  createdAt: string | null;
  updatedAt: string | null;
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
  createdAt: string | null;
  updatedAt: string | null;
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
  createdAt: string | null;
  updatedAt: string | null;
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
  createdAt: string | null;
  updatedAt: string | null;
}

export interface AdminUserRecord {
  id: string;
  email: string;
  displayName: string;
  role: "admin" | "editor";
  roleLabel: string;
  createdAt: string | null;
}

export interface SaveOpenRoleInput {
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

export interface AddAdminUserInput {
  email: string;
  displayName: string;
  password: string;
  role?: "admin" | "editor";
}

export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Enquiries
    fetchEnquiries: builder.query<EnquiryRecord[], number | void>({
      providesTags: ["Enquiries"],
      query: (maxItems = 100) =>
        `/api/admin/enquiries?limit=${encodeURIComponent(maxItems ?? 100)}`,
      transformResponse: (res: { items: EnquiryRecord[] }) => res.items,
    }),
    updateEnquiry: builder.mutation<
      EnquiryRecord,
      { id: string; status?: EnquiryStatus; notes?: string }
    >({
      invalidatesTags: ["Enquiries"],
      query: ({ id, ...updates }) => ({
        url: `/api/admin/enquiries/${encodeURIComponent(id)}`,
        method: "PATCH",
        body: updates,
      }),
      transformResponse: (res: { enquiry: EnquiryRecord }) => res.enquiry,
    }),
    deleteEnquiry: builder.mutation<{ deleted: boolean; id: string }, string>({
      invalidatesTags: ["Enquiries"],
      query: (id) => ({
        url: `/api/admin/enquiries/${encodeURIComponent(id)}`,
        method: "DELETE",
      }),
    }),

    // Contacts
    fetchContacts: builder.query<ContactRecord[], number | void>({
      providesTags: ["Contacts"],
      query: (maxItems = 100) =>
        `/api/admin/contacts?limit=${encodeURIComponent(maxItems ?? 100)}`,
      transformResponse: (res: { items: ContactRecord[] }) => res.items,
    }),
    updateContact: builder.mutation<
      ContactRecord,
      { id: string; status?: ContactStatus; notes?: string }
    >({
      invalidatesTags: ["Contacts"],
      query: ({ id, ...updates }) => ({
        url: `/api/admin/contacts/${encodeURIComponent(id)}`,
        method: "PATCH",
        body: updates,
      }),
      transformResponse: (res: { contact: ContactRecord }) => res.contact,
    }),
    deleteContact: builder.mutation<{ deleted: boolean; id: string }, string>({
      invalidatesTags: ["Contacts"],
      query: (id) => ({
        url: `/api/admin/contacts/${encodeURIComponent(id)}`,
        method: "DELETE",
      }),
    }),

    // Career Applications
    fetchCareerApplications: builder.query<
      CareerApplicationRecord[],
      number | void
    >({
      providesTags: ["CareerApplications"],
      query: (maxItems = 100) =>
        `/api/admin/careers/applications?limit=${encodeURIComponent(maxItems ?? 100)}`,
      transformResponse: (res: { items: CareerApplicationRecord[] }) =>
        res.items,
    }),
    updateCareerApplication: builder.mutation<
      CareerApplicationRecord,
      { id: string; status?: ApplicationStatus; notes?: string }
    >({
      invalidatesTags: ["CareerApplications"],
      query: ({ id, ...updates }) => ({
        url: `/api/admin/careers/applications/${encodeURIComponent(id)}`,
        method: "PATCH",
        body: updates,
      }),
      transformResponse: (res: { application: CareerApplicationRecord }) =>
        res.application,
    }),
    deleteCareerApplication: builder.mutation<
      { deleted: boolean; id: string },
      string
    >({
      invalidatesTags: ["CareerApplications"],
      query: (id) => ({
        url: `/api/admin/careers/applications/${encodeURIComponent(id)}`,
        method: "DELETE",
      }),
    }),

    // Open Roles
    fetchOpenRolesAdmin: builder.query<OpenRoleRecord[], number | void>({
      providesTags: ["OpenRoles"],
      query: (maxItems = 50) =>
        `/api/admin/careers/roles?limit=${encodeURIComponent(maxItems ?? 50)}`,
      transformResponse: (res: { items: OpenRoleRecord[] }) => res.items,
    }),
    fetchActiveOpenRolesPublic: builder.query<OpenRoleRecord[], void>({
      providesTags: ["OpenRoles"],
      query: () => "/api/careers/roles",
      transformResponse: (res: { items: OpenRoleRecord[] }) => res.items,
    }),
    saveOpenRole: builder.mutation<OpenRoleRecord, SaveOpenRoleInput>({
      invalidatesTags: ["OpenRoles"],
      query: (input) => {
        const shouldCreate = Boolean(input.isNew || !input.id);
        const body = {
          ...(input.id ? { id: input.id } : {}),
          title: input.title,
          department: input.department,
          type: input.type,
          location: input.location,
          experience: input.experience,
          summary: input.summary,
          active: input.active,
        };
        return shouldCreate
          ? {
              url: "/api/admin/careers/roles",
              method: "POST",
              body,
            }
          : {
              url: `/api/admin/careers/roles/${encodeURIComponent(input.id!)}`,
              method: "PUT",
              body,
            };
      },
      transformResponse: (res: { role: OpenRoleRecord }) => res.role,
    }),
    toggleOpenRoleActive: builder.mutation<
      OpenRoleRecord,
      { id: string; active: boolean }
    >({
      invalidatesTags: ["OpenRoles"],
      query: ({ id, active }) => ({
        url: `/api/admin/careers/roles/${encodeURIComponent(id)}/active`,
        method: "PATCH",
        body: { active },
      }),
      transformResponse: (res: { role: OpenRoleRecord }) => res.role,
    }),
    deleteOpenRole: builder.mutation<{ deleted: boolean; id: string }, string>({
      invalidatesTags: ["OpenRoles"],
      query: (id) => ({
        url: `/api/admin/careers/roles/${encodeURIComponent(id)}`,
        method: "DELETE",
      }),
    }),
    seedDefaultRoles: builder.mutation<
      { seededCount: number; items: OpenRoleRecord[] },
      void
    >({
      invalidatesTags: ["OpenRoles"],
      query: () => ({
        url: "/api/admin/careers/roles/seed",
        method: "POST",
      }),
    }),

    // Admin Users
    fetchAdmins: builder.query<AdminUserRecord[], void>({
      providesTags: ["Admins"],
      query: () => "/api/admin/users",
      transformResponse: (res: { items: AdminUserRecord[] }) => res.items,
    }),
    addAdminUser: builder.mutation<AdminUserRecord, AddAdminUserInput>({
      invalidatesTags: ["Admins"],
      query: (input) => ({
        url: "/api/admin/users",
        method: "POST",
        body: input,
      }),
      transformResponse: (res: { user: AdminUserRecord }) => res.user,
    }),
    removeAdminUser: builder.mutation<{ deleted: boolean; id: string }, string>(
      {
        invalidatesTags: ["Admins"],
        query: (id) => ({
          url: `/api/admin/users/${encodeURIComponent(id)}`,
          method: "DELETE",
        }),
      },
    ),
  }),
});

export const {
  useFetchEnquiriesQuery,
  useUpdateEnquiryMutation,
  useDeleteEnquiryMutation,
  useFetchContactsQuery,
  useUpdateContactMutation,
  useDeleteContactMutation,
  useFetchCareerApplicationsQuery,
  useUpdateCareerApplicationMutation,
  useDeleteCareerApplicationMutation,
  useFetchOpenRolesAdminQuery,
  useFetchActiveOpenRolesPublicQuery,
  useSaveOpenRoleMutation,
  useToggleOpenRoleActiveMutation,
  useDeleteOpenRoleMutation,
  useSeedDefaultRolesMutation,
  useFetchAdminsQuery,
  useAddAdminUserMutation,
  useRemoveAdminUserMutation,
} = dashboardApi;

// -----------------------------------------------------------------------------
// Explicit user-triggered CSV Export & Date Formatters
// -----------------------------------------------------------------------------
export function exportToCsv(
  filename: string,
  headers: string[],
  rows: (string | number | null | undefined)[][],
) {
  const escapeCell = (cell: string | number | null | undefined) => {
    const str = String(cell ?? "");
    if (/[",\n\r]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const csv = [
    headers.map(escapeCell).join(","),
    ...rows.map((r) => r.map(escapeCell).join(",")),
  ].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function parseDateValue(value: Date | string | null | undefined): Date | null {
  if (!value) return null;
  if (value instanceof Date)
    return Number.isNaN(value.getTime()) ? null : value;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export function formatShortDate(
  date: Date | string | null | undefined,
): string {
  const parsed = parseDateValue(date);
  if (!parsed) return "—";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsed);
}

export function formatDateTime(date: Date | string | null | undefined): string {
  const parsed = parseDateValue(date);
  if (!parsed) return "—";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(parsed);
}
