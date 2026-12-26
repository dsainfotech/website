import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import {
  Briefcase,
  Download,
  ExternalLink,
  Mail,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Trash2,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { AdminDrawer } from '../../components/admin/AdminDrawer';
import { AdminStatusLabel, formatStatusLabel } from '../../components/admin/AdminStatus';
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
} from '../../config/validation';
import { getFriendlyFirestoreMessage } from '../../lib/firebase';
import { SITE_CONFIG } from '../../data';

type CareerTab = 'applications' | 'roles';

export default function AdminCareersPage() {
  const [tab, setTab] = useState<CareerTab>('applications');
  const [applications, setApplications] = useState<CareerApplicationRecord[]>([]);
  const [roles, setRoles] = useState<OpenRoleRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ApplicationStatus>('all');

  // Application drawer state
  const [selectedApp, setSelectedApp] = useState<CareerApplicationRecord | null>(null);
  const [draftStatus, setDraftStatus] = useState<ApplicationStatus>('new');
  const [draftNotes, setDraftNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [confirmDeleteApp, setConfirmDeleteApp] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Role modal/drawer state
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
  const [confirmDeleteRoleId, setConfirmDeleteRoleId] = useState<string | null>(null);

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

  const filteredApps = useMemo(() => {
    const q = search.trim().toLowerCase();
    return applications.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.fullName.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q) ||
        item.refCode.toLowerCase().includes(q)
      );
    });
  }, [applications, search, statusFilter]);

  const openApp = (record: CareerApplicationRecord) => {
    setSelectedApp(record);
    setDraftStatus(record.status);
    setDraftNotes(record.notes ?? '');
    setConfirmDeleteApp(false);
    setFeedback(null);
  };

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

  const openNewRoleDrawer = () => {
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
  };

  const openEditRoleDrawer = (role: OpenRoleRecord) => {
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
  };

  const handleSaveRole = async (e: FormEvent) => {
    e.preventDefault();
    if (roleTitle.trim().length < 2 || roleSummary.trim().length < 10) {
      setRoleFeedback('Please provide a role title and a summary (10+ characters).');
      return;
    }
    setSaving(true);
    setRoleFeedback(null);
    try {
      await saveOpenRole({
        id: editingRoleId,
        title: roleTitle,
        department: roleDepartment,
        type: roleType,
        location: roleLocation,
        experience: roleExperience,
        summary: roleSummary,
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

  const handleToggleRole = async (role: OpenRoleRecord) => {
    try {
      await toggleOpenRoleActive(role.id, !role.active);
      setRoles((prev) =>
        prev.map((item) => (item.id === role.id ? { ...item, active: !role.active } : item))
      );
    } catch (err) {
      setError(getFriendlyFirestoreMessage(err));
    }
  };

  const handleDeleteRole = async (id: string) => {
    try {
      await deleteOpenRole(id);
      setRoles((prev) => prev.filter((item) => item.id !== id));
      setConfirmDeleteRoleId(null);
    } catch (err) {
      setError(getFriendlyFirestoreMessage(err));
    }
  };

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
          className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-[#0B1020] w-fit"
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

      {error ? (
        <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
          {error}
        </div>
      ) : null}

      {tab === 'applications' ? (
        <>
          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter applications by status"
              className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-[#0B1020] w-fit"
            >
              {(['all', ...APPLICATION_STATUSES] as const).map((status) => {
                const count =
                  status === 'all'
                    ? applications.length
                    : applications.filter((i) => i.status === status).length;
                const active = statusFilter === status;
                return (
                  <button
                    key={status}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setStatusFilter(status)}
                    className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-white text-slate-950 shadow-sm dark:bg-[#4169FF] dark:text-white'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    <span>{status === 'all' ? 'All' : formatStatusLabel(status)}</span>
                    <span className="ml-1.5 font-mono text-[11px] tabular-nums opacity-70">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search applicant or role..."
                className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#4169FF] focus:outline-none focus:ring-2 focus:ring-[#4169FF]/20 dark:border-white/12 dark:bg-[#0B1020] dark:text-slate-100"
              />
            </div>
          </div>

          <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#0B1020]">
            {loading ? (
              <div className="divide-y divide-slate-200 dark:divide-white/10">
                {[1, 2, 3, 4].map((n) => (
                  <div key={n} className="flex h-12 items-center px-6">
                    <div className="h-3.5 w-full max-w-lg animate-pulse rounded bg-slate-200 dark:bg-white/10" />
                  </div>
                ))}
              </div>
            ) : filteredApps.length === 0 ? (
              <div className="px-6 py-14 text-center">
                <Briefcase className="mx-auto h-7 w-7 text-slate-400" aria-hidden="true" />
                <p className="mt-3 text-sm font-medium text-slate-900 dark:text-slate-100">
                  No applications found
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Candidate submissions from the Careers page will appear here.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-400">
                    <tr>
                      <th className="px-5 py-3">Candidate</th>
                      <th className="px-4 py-3">Role</th>
                      <th className="px-4 py-3">Portfolio</th>
                      <th className="px-4 py-3">Stage</th>
                      <th className="px-5 py-3 text-right">Applied</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                    {filteredApps.map((app) => (
                      <tr
                        key={app.id}
                        onClick={() => openApp(app)}
                        className="cursor-pointer transition-colors hover:bg-slate-50/90 dark:hover:bg-white/[0.03]"
                      >
                        <td className="px-5 py-3">
                          <p className="font-medium text-slate-950 dark:text-white">{app.fullName}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{app.email}</p>
                        </td>
                        <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{app.role}</td>
                        <td className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400">
                          {app.portfolioUrl ? 'Link attached' : '—'}
                        </td>
                        <td className="px-4 py-3">
                          <AdminStatusLabel status={app.status} />
                        </td>
                        <td className="px-5 py-3 text-right font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
                          {formatShortDate(app.createdAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="mt-6">
          {loading ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 dark:border-white/10 dark:bg-[#0B1020]">
              <div className="h-4 w-48 animate-pulse rounded bg-slate-200 dark:bg-white/10" />
            </div>
          ) : roles.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center dark:border-white/10 dark:bg-[#0B1020]">
              <Briefcase className="mx-auto h-7 w-7 text-slate-400" aria-hidden="true" />
              <p className="mt-3 text-sm font-medium text-slate-900 dark:text-slate-100">
                No managed roles stored yet
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                The public Careers page falls back to the 5 default roles in code. You can import them
                here to toggle visibility or edit them directly.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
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
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#0B1020]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-400">
                    <tr>
                      <th className="px-5 py-3">Role Title</th>
                      <th className="px-4 py-3">Department</th>
                      <th className="px-4 py-3">Location</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-5 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                    {roles.map((role) => (
                      <tr key={role.id} className="hover:bg-slate-50/80 dark:hover:bg-white/[0.03]">
                        <td className="px-5 py-3.5">
                          <p className="font-medium text-slate-950 dark:text-white">{role.title}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {role.type} · {role.experience}
                          </p>
                        </td>
                        <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                          {role.department}
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-400">
                          {role.location}
                        </td>
                        <td className="px-4 py-3">
                          <button
                            type="button"
                            onClick={() => void handleToggleRole(role)}
                            className={`text-xs font-medium cursor-pointer hover:underline ${
                              role.active
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {role.active ? 'Open' : 'Paused'}
                          </button>
                        </td>
                        <td className="px-5 py-3 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => openEditRoleDrawer(role)}
                              className="text-xs font-medium text-[#4169FF] hover:underline dark:text-[#22D3EE] cursor-pointer"
                            >
                              Edit
                            </button>
                            {confirmDeleteRoleId === role.id ? (
                              <span className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => void handleDeleteRole(role.id)}
                                  className="text-xs font-medium text-rose-600 hover:underline cursor-pointer"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteRoleId(null)}
                                  className="text-xs text-slate-500 hover:underline cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteRoleId(role.id)}
                                className="text-xs font-medium text-rose-600 hover:underline dark:text-rose-400 cursor-pointer"
                              >
                                Delete
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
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
                <select
                  id="app-status"
                  value={draftStatus}
                  onChange={(e) => setDraftStatus(e.target.value as ApplicationStatus)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#4169FF] focus:outline-none dark:border-white/15 dark:bg-[#080D1A] dark:text-slate-100"
                >
                  {APPLICATION_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {formatStatusLabel(st)}
                    </option>
                  ))}
                </select>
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
              <select
                id="role-dept"
                value={roleDepartment}
                onChange={(e) => setRoleDepartment(e.target.value as RoleDepartment)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#4169FF] focus:outline-none dark:border-white/15 dark:bg-[#080D1A] dark:text-slate-100"
              >
                {ROLE_DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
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
