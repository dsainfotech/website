import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  Mail,
  PauseCircle,
  Pencil,
  Phone,
  PlayCircle,
  Plus,
  RefreshCw,
  Star,
  Trash2,
  UserCheck,
  XCircle,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { AdminDrawer } from '../../components/admin/AdminDrawer';
import {
  AdminDataTable,
  AdminDataTableColumn,
  AdminDataTableFilter,
} from '../../components/admin/AdminDataTable';
import { AdminSelect, AdminSelectOption } from '../../components/admin/AdminSelect';
import { AdminActionItem } from '../../components/admin/AdminActionMenu';
import {
  AdminStatusLabel,
  formatStatusLabel,
  getStatusMeta,
} from '../../components/admin/AdminStatus';
import { SEO } from '../../components/common/SEO';
import {
  CareerApplicationRecord,
  deleteCareerApplication,
  deleteOpenRole,
  exportToCsv,
  fetchCareerApplications,
  fetchOpenRolesAdmin,
  formatDateTime,
  formatShortDate,
  OpenRoleRecord,
  saveOpenRole,
  seedDefaultRolesFromSite,
  toggleOpenRoleActive,
  updateCareerApplication,
} from '../../services/dashboardService';
import {
  APPLICATION_STATUSES,
  ApplicationStatus,
  ROLE_DEPARTMENTS,
  RoleDepartment,
  VALIDATION_LIMITS,
} from '../../config/validation';
import { getFriendlyFirestoreMessage } from '../../lib/firebase';
import { SITE_CONFIG } from '../../data';

type CareerTab = 'applications' | 'roles';

export default function AdminCareersPage() {
  const [tab, setTab] = useState<CareerTab>('applications');
  const [applications, setApplications] = useState<CareerApplicationRecord[]>([]);
  const [filteredApps, setFilteredApps] = useState<CareerApplicationRecord[]>([]);
  const [roles, setRoles] = useState<OpenRoleRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ApplicationStatus>('all');
  const [portfolioFilter, setPortfolioFilter] = useState<string>('all');
  const [roleSearch, setRoleSearch] = useState('');
  const [roleDeptFilter, setRoleDeptFilter] = useState<string>('all');
  const [roleStatusFilter, setRoleStatusFilter] = useState<string>('all');

  // Application drawer state
  const [selectedApp, setSelectedApp] = useState<CareerApplicationRecord | null>(null);
  const [draftStatus, setDraftStatus] = useState<ApplicationStatus>('new');
  const [draftNotes, setDraftNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [confirmDeleteApp, setConfirmDeleteApp] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Role drawer state
  const [roleDrawerOpen, setRoleDrawerOpen] = useState(false);
  const [editingRoleId, setEditingRoleId] = useState<string | undefined>(undefined);
  const [roleTitle, setRoleTitle] = useState('');
  const [roleDepartment, setRoleDepartment] = useState<RoleDepartment>('Engineering');
  const [roleType, setRoleType] = useState('Full-time');
  const [roleLocation, setRoleLocation] = useState(`Hybrid (${SITE_CONFIG.city}) / Remote`);
  const [roleExperience, setRoleExperience] = useState('2+ years');
  const [roleSummary, setRoleSummary] = useState('');
  const [roleActive, setRoleActive] = useState(true);
  const [roleFeedback, setRoleFeedback] = useState<string | null>(null);
  const [seedingRoles, setSeedingRoles] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [apps, roleList] = await Promise.all([
        fetchCareerApplications(100),
        fetchOpenRolesAdmin(50),
      ]);
      setApplications(apps);
      setRoles(roleList);
    } catch (err) {
      setError(getFriendlyFirestoreMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const statusSelectOptions = useMemo<AdminSelectOption<ApplicationStatus>[]>(
    () =>
      APPLICATION_STATUSES.map((st) => {
        const meta = getStatusMeta(st);
        return {
          value: st,
          label: meta.label,
          icon: meta.Icon,
          colorClass: meta.colorClass,
        };
      }),
    []
  );

  const departmentSelectOptions = useMemo<AdminSelectOption<RoleDepartment>[]>(
    () => ROLE_DEPARTMENTS.map((dept) => ({ value: dept, label: dept })),
    []
  );

  const openApp = useCallback((record: CareerApplicationRecord) => {
    setSelectedApp(record);
    setDraftStatus(record.status);
    setDraftNotes(record.notes ?? '');
    setConfirmDeleteApp(false);
    setFeedback(null);
  }, []);

  const quickUpdateAppStatus = useCallback(
    async (record: CareerApplicationRecord, nextStatus: ApplicationStatus) => {
      setError(null);
      try {
        await updateCareerApplication(record.id, { status: nextStatus, notes: record.notes ?? '' });
        setApplications((prev) =>
          prev.map((row) => (row.id === record.id ? { ...row, status: nextStatus } : row))
        );
        setSelectedApp((prev) =>
          prev && prev.id === record.id ? { ...prev, status: nextStatus } : prev
        );
      } catch (err) {
        setError(getFriendlyFirestoreMessage(err));
      }
    },
    []
  );

  const deleteAppById = useCallback(async (id: string) => {
    setError(null);
    try {
      await deleteCareerApplication(id);
      setApplications((prev) => prev.filter((row) => row.id !== id));
      setSelectedApp((prev) => (prev && prev.id === id ? null : prev));
    } catch (err) {
      setError(getFriendlyFirestoreMessage(err));
    }
  }, []);

  const handleSaveApp = async () => {
    if (!selectedApp) return;
    setSaving(true);
    setFeedback(null);
    try {
      await updateCareerApplication(selectedApp.id, { status: draftStatus, notes: draftNotes });
      setApplications((prev) =>
        prev.map((row) =>
          row.id === selectedApp.id ? { ...row, status: draftStatus, notes: draftNotes } : row
        )
      );
      setSelectedApp((prev) => (prev ? { ...prev, status: draftStatus, notes: draftNotes } : null));
      setFeedback('Changes saved.');
    } catch (err) {
      setFeedback(getFriendlyFirestoreMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteApp = async () => {
    if (!selectedApp) return;
    setSaving(true);
    try {
      await deleteCareerApplication(selectedApp.id);
      setApplications((prev) => prev.filter((row) => row.id !== selectedApp.id));
      setSelectedApp(null);
      setConfirmDeleteApp(false);
    } catch (err) {
      setFeedback(getFriendlyFirestoreMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const openNewRoleDrawer = useCallback(() => {
    setEditingRoleId(undefined);
    setRoleTitle('');
    setRoleDepartment('Engineering');
    setRoleType('Full-time');
    setRoleLocation(`Hybrid (${SITE_CONFIG.city}) / Remote`);
    setRoleExperience('2+ years');
    setRoleSummary('');
    setRoleActive(true);
    setRoleFeedback(null);
    setRoleDrawerOpen(true);
  }, []);

  const openEditRoleDrawer = useCallback((role: OpenRoleRecord) => {
    setEditingRoleId(role.id);
    setRoleTitle(role.title);
    setRoleDepartment(role.department);
    setRoleType(role.type);
    setRoleLocation(role.location);
    setRoleExperience(role.experience);
    setRoleSummary(role.summary);
    setRoleActive(role.active);
    setRoleFeedback(null);
    setRoleDrawerOpen(true);
  }, []);

  const handleSaveRole = async (e: FormEvent) => {
    e.preventDefault();
    const cleanTitle = roleTitle.trim();
    const cleanType = roleType.trim();
    const cleanLocation = roleLocation.trim();
    const cleanExperience = roleExperience.trim();
    const cleanSummary = roleSummary.trim();

    if (
      cleanTitle.length < VALIDATION_LIMITS.roleTitle.min ||
      cleanTitle.length > VALIDATION_LIMITS.roleTitle.max
    ) {
      setRoleFeedback(`Role title must be ${VALIDATION_LIMITS.roleTitle.min}–${VALIDATION_LIMITS.roleTitle.max} characters.`);
      return;
    }
    if (
      cleanType.length < VALIDATION_LIMITS.roleType.min ||
      cleanType.length > VALIDATION_LIMITS.roleType.max
    ) {
      setRoleFeedback(`Employment type must be ${VALIDATION_LIMITS.roleType.min}–${VALIDATION_LIMITS.roleType.max} characters.`);
      return;
    }
    if (
      cleanLocation.length < VALIDATION_LIMITS.roleLocation.min ||
      cleanLocation.length > VALIDATION_LIMITS.roleLocation.max
    ) {
      setRoleFeedback(`Location must be ${VALIDATION_LIMITS.roleLocation.min}–${VALIDATION_LIMITS.roleLocation.max} characters.`);
      return;
    }
    if (
      cleanExperience.length < VALIDATION_LIMITS.roleExperience.min ||
      cleanExperience.length > VALIDATION_LIMITS.roleExperience.max
    ) {
      setRoleFeedback(`Experience must be ${VALIDATION_LIMITS.roleExperience.min}–${VALIDATION_LIMITS.roleExperience.max} characters.`);
      return;
    }
    if (
      cleanSummary.length < VALIDATION_LIMITS.roleSummary.min ||
      cleanSummary.length > VALIDATION_LIMITS.roleSummary.max
    ) {
      setRoleFeedback(`Role summary must be ${VALIDATION_LIMITS.roleSummary.min}–${VALIDATION_LIMITS.roleSummary.max} characters.`);
      return;
    }

    setSaving(true);
    setRoleFeedback(null);
    try {
      await saveOpenRole({
        id: editingRoleId,
        title: cleanTitle,
        department: roleDepartment,
        type: cleanType,
        location: cleanLocation,
        experience: cleanExperience,
        summary: cleanSummary,
        active: roleActive,
      });
      await load();
      setRoleDrawerOpen(false);
    } catch (err) {
      setRoleFeedback(getFriendlyFirestoreMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleToggleRole = useCallback(async (role: OpenRoleRecord) => {
    try {
      await toggleOpenRoleActive(role.id, !role.active);
      setRoles((prev) =>
        prev.map((item) => (item.id === role.id ? { ...item, active: !role.active } : item))
      );
    } catch (err) {
      setError(getFriendlyFirestoreMessage(err));
    }
  }, []);

  const handleDeleteRole = useCallback(async (id: string) => {
    try {
      await deleteOpenRole(id);
      setRoles((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(getFriendlyFirestoreMessage(err));
    }
  }, []);

  const handleSeedDefaultRoles = async () => {
    setSeedingRoles(true);
    setError(null);
    try {
      await seedDefaultRolesFromSite();
      await load();
    } catch (err) {
      setError(getFriendlyFirestoreMessage(err));
    } finally {
      setSeedingRoles(false);
    }
  };

  const handleExportApps = () => {
    exportToCsv(
      'dsa-infotech-career-applications.csv',
      ['Ref', 'Full Name', 'Email', 'Phone', 'Role', 'Portfolio URL', 'Status', 'Created'],
      filteredApps.map((a) => [
        a.refCode,
        a.fullName,
        a.email,
        a.phone ?? '',
        a.role,
        a.portfolioUrl ?? '',
        a.status,
        a.createdAt ? a.createdAt.toISOString() : '',
      ])
    );
  };

  const appColumns = useMemo<AdminDataTableColumn<CareerApplicationRecord>[]>(
    () => [
      {
        key: 'candidate',
        header: 'Candidate',
        sortValue: (app) => app.fullName,
        render: (app) => (
          <div>
            <p className="font-medium text-slate-950 dark:text-white">{app.fullName}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{app.email}</p>
          </div>
        ),
      },
      {
        key: 'role',
        header: 'Role',
        sortValue: (app) => app.role,
        render: (app) => <span className="text-slate-700 dark:text-slate-300">{app.role}</span>,
      },
      {
        key: 'portfolio',
        header: 'Portfolio',
        hideBelow: 'md',
        sortValue: (app) => (app.portfolioUrl ? 1 : 0),
        render: (app) =>
          app.portfolioUrl ? (
            <a
              href={app.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#4169FF] hover:underline dark:text-[#22D3EE]"
            >
              Link
              <ExternalLink className="h-3 w-3" />
            </a>
          ) : (
            <span className="text-xs text-slate-400">—</span>
          ),
      },
      {
        key: 'status',
        header: 'Stage',
        sortValue: (app) => app.status,
        render: (app) => <AdminStatusLabel status={app.status} />,
      },
      {
        key: 'createdAt',
        header: 'Applied',
        align: 'right',
        sortValue: (app) => app.createdAt,
        render: (app) => (
          <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
            {formatShortDate(app.createdAt)}
          </span>
        ),
      },
    ],
    []
  );

  const appFilters = useMemo<AdminDataTableFilter<CareerApplicationRecord>[]>(
    () => [
      {
        key: 'status',
        label: 'Filter applications by status',
        type: 'tabs',
        value: statusFilter,
        onChange: (val) => setStatusFilter(val as 'all' | ApplicationStatus),
        includeCounts: true,
        options: [
          { value: 'all', label: 'All' },
          ...APPLICATION_STATUSES.map((st) => ({ value: st, label: formatStatusLabel(st) })),
        ],
        matchRow: (row, val) => row.status === val,
      },
      {
        key: 'portfolio',
        label: 'Filter by portfolio link',
        type: 'select',
        value: portfolioFilter,
        onChange: setPortfolioFilter,
        options: [
          { value: 'all', label: 'All candidates' },
          { value: 'has_link', label: 'With portfolio link' },
          { value: 'no_link', label: 'No link attached' },
        ],
        matchRow: (row, val) =>
          val === 'has_link' ? Boolean(row.portfolioUrl) : !row.portfolioUrl,
      },
    ],
    [portfolioFilter, statusFilter]
  );

  const getAppActions = useCallback(
    (app: CareerApplicationRecord): AdminActionItem[] => [
      {
        key: 'view',
        label: 'Review application',
        icon: Eye,
        color: 'primary',
        onClick: () => openApp(app),
      },
      {
        key: 'email',
        label: 'Email candidate',
        icon: Mail,
        color: 'info',
        href: `mailto:${app.email}?subject=${encodeURIComponent(`Your application for ${app.role}`)}`,
      },
      {
        key: 'portfolio',
        label: 'Open portfolio',
        icon: ExternalLink,
        color: 'default',
        href: app.portfolioUrl,
        external: true,
        hidden: !app.portfolioUrl,
      },
      {
        key: 'shortlist',
        label: 'Shortlist',
        icon: Star,
        color: 'warning',
        separatorBefore: true,
        hidden: app.status === 'shortlisted',
        onClick: () => quickUpdateAppStatus(app, 'shortlisted'),
      },
      {
        key: 'hire',
        label: 'Mark Hired',
        icon: UserCheck,
        color: 'success',
        hidden: app.status === 'hired',
        onClick: () => quickUpdateAppStatus(app, 'hired'),
      },
      {
        key: 'reject',
        label: 'Mark Rejected',
        icon: XCircle,
        color: 'danger',
        hidden: app.status === 'rejected',
        onClick: () => quickUpdateAppStatus(app, 'rejected'),
      },
      {
        key: 'delete',
        label: 'Delete application',
        confirmLabel: 'Confirm delete',
        icon: Trash2,
        color: 'danger',
        separatorBefore: true,
        onClick: () => deleteAppById(app.id),
      },
    ],
    [deleteAppById, openApp, quickUpdateAppStatus]
  );

  const roleColumns = useMemo<AdminDataTableColumn<OpenRoleRecord>[]>(
    () => [
      {
        key: 'title',
        header: 'Role Title',
        sortValue: (role) => role.title,
        render: (role) => (
          <div>
            <p className="font-medium text-slate-950 dark:text-white">{role.title}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {role.type} · {role.experience}
            </p>
          </div>
        ),
      },
      {
        key: 'department',
        header: 'Department',
        sortValue: (role) => role.department,
        render: (role) => (
          <span className="text-slate-600 dark:text-slate-300">{role.department}</span>
        ),
      },
      {
        key: 'location',
        header: 'Location',
        sortValue: (role) => role.location,
        hideBelow: 'md',
        render: (role) => (
          <span className="text-xs text-slate-600 dark:text-slate-400">{role.location}</span>
        ),
      },
      {
        key: 'active',
        header: 'Status',
        sortValue: (role) => (role.active ? 'Open' : 'Paused'),
        render: (role) => (
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-medium ${
              role.active
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {role.active ? (
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <PauseCircle className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {role.active ? 'Open' : 'Paused'}
          </span>
        ),
      },
    ],
    []
  );

  const roleFilters = useMemo<AdminDataTableFilter<OpenRoleRecord>[]>(
    () => [
      {
        key: 'status',
        label: 'Filter roles by visibility',
        type: 'tabs',
        value: roleStatusFilter,
        onChange: setRoleStatusFilter,
        includeCounts: true,
        options: [
          { value: 'all', label: 'All' },
          { value: 'open', label: 'Open' },
          { value: 'paused', label: 'Paused' },
        ],
        matchRow: (row, val) => (val === 'open' ? row.active : !row.active),
      },
      {
        key: 'department',
        label: 'Filter by department',
        type: 'select',
        value: roleDeptFilter,
        onChange: setRoleDeptFilter,
        includeCounts: true,
        options: [
          { value: 'all', label: 'All departments' },
          ...ROLE_DEPARTMENTS.map((d) => ({ value: d, label: d })),
        ],
        matchRow: (row, val) => row.department === val,
      },
    ],
    [roleDeptFilter, roleStatusFilter]
  );

  const getRoleActions = useCallback(
    (role: OpenRoleRecord): AdminActionItem[] => [
      {
        key: 'edit',
        label: 'Edit role',
        icon: Pencil,
        color: 'primary',
        onClick: () => openEditRoleDrawer(role),
      },
      {
        key: 'toggle',
        label: role.active ? 'Pause listing' : 'Publish listing',
        icon: role.active ? PauseCircle : PlayCircle,
        color: role.active ? 'warning' : 'success',
        onClick: () => handleToggleRole(role),
      },
      {
        key: 'delete',
        label: 'Delete role',
        confirmLabel: 'Confirm delete',
        icon: Trash2,
        color: 'danger',
        separatorBefore: true,
        onClick: () => handleDeleteRole(role.id),
      },
    ],
    [handleDeleteRole, handleToggleRole, openEditRoleDrawer]
  );

  return (
    <AdminLayout
      actions={
        <div className="flex items-center gap-2">
          {tab === 'applications' ? (
            <button
              type="button"
              onClick={handleExportApps}
              disabled={filteredApps.length === 0}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-50 dark:border-white/12 dark:text-slate-200 dark:hover:bg-white/[0.06] cursor-pointer whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Export CSV</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={openNewRoleDrawer}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#4169FF] px-3 text-xs font-medium text-white transition-colors hover:bg-[#3358E6] cursor-pointer whitespace-nowrap"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add role</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => void load()}
            disabled={loading}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-50 dark:border-white/12 dark:text-slate-200 dark:hover:bg-white/[0.06] cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      }
    >
      <SEO title="Careers – Admin" description="Manage job applications and open roles." canonicalPath="/admin/careers" noIndex />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            Careers &amp; Hiring
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Review incoming candidate applications and manage open role listings.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Careers section tabs"
          className="flex w-fit items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-[#0B1020]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'applications'}
            onClick={() => setTab('applications')}
            className={`min-h-[34px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
              tab === 'applications'
                ? 'bg-white text-slate-950 shadow-sm dark:bg-[#4169FF] dark:text-white'
                : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            Applications ({applications.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'roles'}
            onClick={() => setTab('roles')}
            className={`min-h-[34px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
              tab === 'roles'
                ? 'bg-white text-slate-950 shadow-sm dark:bg-[#4169FF] dark:text-white'
                : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            Open Roles ({roles.length})
          </button>
        </div>
      </div>

      {tab === 'applications' ? (
        <AdminDataTable
          className="mt-6"
          data={applications}
          columns={appColumns}
          getRowId={(app) => app.id}
          loading={loading}
          error={error}
          minWidthClass="min-w-[720px]"
          defaultSort={{ key: 'createdAt', direction: 'desc' }}
          onRowClick={openApp}
          onFilteredRowsChange={setFilteredApps}
          search={{
            value: search,
            onChange: setSearch,
            placeholder: 'Search applicant or role...',
            filterFn: (item, q) =>
              item.fullName.toLowerCase().includes(q) ||
              item.email.toLowerCase().includes(q) ||
              item.role.toLowerCase().includes(q) ||
              item.refCode.toLowerCase().includes(q),
          }}
          filters={appFilters}
          actions={getAppActions}
          actionsMenuAriaLabel={(app) => `Actions for ${app.fullName}`}
          emptyState={{
            icon: Briefcase,
            title: 'No applications found',
            description:
              applications.length === 0
                ? 'Candidate submissions from the Careers page will appear here.'
                : 'Try adjusting your search or filter.',
          }}
        />
      ) : (
        <AdminDataTable
          className="mt-6"
          data={roles}
          columns={roleColumns}
          getRowId={(role) => role.id}
          loading={loading}
          error={error}
          minWidthClass="min-w-[720px]"
          defaultSort={{ key: 'title', direction: 'asc' }}
          onRowClick={openEditRoleDrawer}
          search={{
            value: roleSearch,
            onChange: setRoleSearch,
            placeholder: 'Search role, department, location...',
            filterFn: (role, q) =>
              role.title.toLowerCase().includes(q) ||
              role.department.toLowerCase().includes(q) ||
              role.location.toLowerCase().includes(q) ||
              role.type.toLowerCase().includes(q),
          }}
          filters={roleFilters}
          actions={getRoleActions}
          actionsMenuAriaLabel={(role) => `Actions for ${role.title}`}
          emptyState={{
            icon: Briefcase,
            title: roles.length === 0 ? 'No managed roles stored yet' : 'No roles match your view',
            description:
              roles.length === 0
                ? 'The public Careers page falls back to the 5 default roles in code. You can import them here to toggle visibility or edit them directly.'
                : 'Try clearing your search or selecting another filter.',
            action:
              roles.length === 0 ? (
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => void handleSeedDefaultRoles()}
                    disabled={seedingRoles}
                    className="inline-flex min-h-[38px] items-center rounded-lg bg-[#4169FF] px-4 py-2 text-xs font-medium text-white hover:bg-[#3358E6] disabled:opacity-60 cursor-pointer"
                  >
                    {seedingRoles ? 'Importing...' : 'Import 5 default roles'}
                  </button>
                  <button
                    type="button"
                    onClick={openNewRoleDrawer}
                    className="inline-flex min-h-[38px] items-center rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-white/12 dark:text-slate-200 dark:hover:bg-white/[0.06] cursor-pointer"
                  >
                    Create custom role
                  </button>
                </div>
              ) : undefined,
          }}
        />
      )}

      {/* Application Detail Drawer */}
      <AdminDrawer
        open={Boolean(selectedApp)}
        onClose={() => setSelectedApp(null)}
        title={selectedApp?.fullName ?? ''}
        subtitle={
          selectedApp ? `${selectedApp.refCode} · ${formatDateTime(selectedApp.createdAt)}` : undefined
        }
      >
        {selectedApp ? (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              <a
                href={`mailto:${selectedApp.email}?subject=${encodeURIComponent(`Your application for ${selectedApp.role}`)}`}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-white/12 dark:text-slate-200 dark:hover:bg-white/[0.06]"
              >
                <Mail className="h-3.5 w-3.5" />
                Email candidate
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
              {selectedApp.phone ? (
                <a
                  href={`tel:${selectedApp.phone.replace(/[^+\d]/g, '')}`}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-white/12 dark:text-slate-200 dark:hover:bg-white/[0.06]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {selectedApp.phone}
                </a>
              ) : null}
              {selectedApp.portfolioUrl ? (
                <a
                  href={selectedApp.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-[#4169FF] hover:bg-slate-50 dark:border-white/12 dark:text-[#22D3EE] dark:hover:bg-white/[0.06]"
                >
                  Portfolio / GitHub
                  <ExternalLink className="h-3 w-3" />
                </a>
              ) : null}
            </div>

            <div className="border-y border-slate-200 py-5 dark:border-white/10">
              <p className="text-xs text-slate-500 dark:text-slate-400">Applied Role</p>
              <p className="mt-1 text-base font-semibold text-slate-950 dark:text-white">
                {selectedApp.role}
              </p>
              <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">Candidate Note</p>
              <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                {selectedApp.message}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="app-status" className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Hiring Stage
                </label>
                <AdminSelect
                  id="app-status"
                  value={draftStatus}
                  onChange={setDraftStatus}
                  options={statusSelectOptions}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="app-notes" className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Interviewer Notes
                </label>
                <textarea
                  id="app-notes"
                  rows={4}
                  maxLength={2000}
                  value={draftNotes}
                  onChange={(e) => setDraftNotes(e.target.value)}
                  placeholder="Record portfolio impressions, interview feedback, or next step..."
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#4169FF] focus:outline-none dark:border-white/15 dark:bg-[#080D1A] dark:text-slate-100"
                />
              </div>

              {feedback ? <p className="text-xs text-slate-600 dark:text-slate-300">{feedback}</p> : null}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => void handleSaveApp()}
                  disabled={saving}
                  className="inline-flex min-h-[40px] items-center rounded-lg bg-[#4169FF] px-4 py-2 text-sm font-medium text-white hover:bg-[#3358E6] disabled:opacity-60 cursor-pointer"
                >
                  {saving ? 'Saving...' : 'Save changes'}
                </button>

                {confirmDeleteApp ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void handleDeleteApp()}
                      disabled={saving}
                      className="rounded-lg bg-rose-600 px-3 py-2 text-xs font-medium text-white hover:bg-rose-700 cursor-pointer"
                    >
                      Confirm delete
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteApp(false)}
                      className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 dark:border-white/12 dark:text-slate-300 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteApp(true)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </AdminDrawer>

      {/* Role Create / Edit Drawer */}
      <AdminDrawer
        open={roleDrawerOpen}
        onClose={() => setRoleDrawerOpen(false)}
        title={editingRoleId ? 'Edit role listing' : 'Create open role'}
      >
        <form onSubmit={(e) => void handleSaveRole(e)} className="space-y-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="role-title" className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Role Title *
            </label>
            <input
              id="role-title"
              type="text"
              required
              maxLength={140}
              value={roleTitle}
              onChange={(e) => setRoleTitle(e.target.value)}
              placeholder="Senior Frontend Engineer"
              className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#4169FF] focus:outline-none dark:border-white/15 dark:bg-[#080D1A] dark:text-slate-100"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="role-dept" className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Department
              </label>
              <AdminSelect
                id="role-dept"
                value={roleDepartment}
                onChange={setRoleDepartment}
                options={departmentSelectOptions}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="role-type" className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Employment Type
              </label>
              <input
                id="role-type"
                type="text"
                required
                maxLength={60}
                value={roleType}
                onChange={(e) => setRoleType(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#4169FF] focus:outline-none dark:border-white/15 dark:bg-[#080D1A] dark:text-slate-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="role-location" className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Location
              </label>
              <input
                id="role-location"
                type="text"
                required
                maxLength={120}
                value={roleLocation}
                onChange={(e) => setRoleLocation(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#4169FF] focus:outline-none dark:border-white/15 dark:bg-[#080D1A] dark:text-slate-100"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="role-exp" className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Experience
              </label>
              <input
                id="role-exp"
                type="text"
                required
                maxLength={60}
                value={roleExperience}
                onChange={(e) => setRoleExperience(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#4169FF] focus:outline-none dark:border-white/15 dark:bg-[#080D1A] dark:text-slate-100"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="role-summary" className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Role Summary *
            </label>
            <textarea
              id="role-summary"
              rows={4}
              required
              maxLength={600}
              value={roleSummary}
              onChange={(e) => setRoleSummary(e.target.value)}
              placeholder="Summarize responsibilities and key impact..."
              className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#4169FF] focus:outline-none dark:border-white/15 dark:bg-[#080D1A] dark:text-slate-100"
            />
          </div>

          <label className="inline-flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={roleActive}
              onChange={(e) => setRoleActive(e.target.checked)}
              className="h-4 w-4 accent-[#4169FF]"
            />
            <span>Active (visible on public Careers page)</span>
          </label>

          {roleFeedback ? (
            <p className="text-xs text-rose-600 dark:text-rose-400">{roleFeedback}</p>
          ) : null}

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex min-h-[40px] items-center rounded-lg bg-[#4169FF] px-4 py-2 text-sm font-medium text-white hover:bg-[#3358E6] disabled:opacity-60 cursor-pointer"
            >
              {saving ? 'Saving...' : editingRoleId ? 'Update role' : 'Publish role'}
            </button>
            <button
              type="button"
              onClick={() => setRoleDrawerOpen(false)}
              className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 dark:border-white/12 dark:text-slate-300 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      </AdminDrawer>
    </AdminLayout>
  );
}
