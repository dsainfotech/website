import { FormEvent, useCallback, useMemo, useState } from 'react';
import { Mail, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import {
  AdminDataTable,
  AdminDataTableColumn,
} from '../../components/admin/AdminDataTable';
import { AdminActionItem } from '../../components/admin/AdminActionMenu';
import { SEO } from '../../components/common/SEO';
import { useAuth } from '../../contexts/AuthContext';
import {
  AdminUserRecord,
  formatShortDate,
  useAddAdminUserMutation,
  useFetchAdminsQuery,
  useRemoveAdminUserMutation,
} from '../../services/dashboardService';
import { VALIDATION_LIMITS } from '../../config/validation';
import { getFriendlyApiErrorMessage } from '../../lib/apiClient';
import { SITE_CONFIG } from '../../data';

export default function AdminSettingsPage() {
  const { user, isBootstrappedAdmin } = useAuth();
  const { data: admins = [], isLoading: loading, error: fetchError } = useFetchAdminsQuery();
  const [addAdminUser] = useAddAdminUserMutation();
  const [removeAdminUser] = useRemoveAdminUserMutation();
  const [email, setEmail] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'admin' | 'editor'>('admin');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [mutationError, setMutationError] = useState<string | null>(null);

  const error = mutationError || (fetchError ? getFriendlyApiErrorMessage(fetchError) : null);
  const setError = setMutationError;

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    const cleanDisplayName = displayName.trim();

    if (
      cleanDisplayName.length < 2 ||
      cleanDisplayName.length > VALIDATION_LIMITS.displayName.max
    ) {
      setError(
        `Full name must be between 2 and ${VALIDATION_LIMITS.displayName.max} characters.`,
      );
      return;
    }
    if (
      cleanEmail.length < VALIDATION_LIMITS.email.min ||
      cleanEmail.length > VALIDATION_LIMITS.email.max ||
      !VALIDATION_LIMITS.email.pattern.test(cleanEmail)
    ) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    setSaving(true);
    setError(null);
    setMessage(null);
    try {
      await addAdminUser({
        email: cleanEmail,
        displayName: cleanDisplayName,
        password,
        role,
      }).unwrap();
      setEmail('');
      setDisplayName('');
      setPassword('');
      setRole('admin');
      setMessage('Team member added successfully.');
    } catch (err) {
      setError(getFriendlyApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = useCallback(async (targetId: string) => {
    setError(null);
    try {
      await removeAdminUser(targetId).unwrap();
    } catch (err) {
      setError(getFriendlyApiErrorMessage(err));
    }
  }, [removeAdminUser]);

  const adminColumns = useMemo<AdminDataTableColumn<AdminUserRecord>[]>(
    () => [
      {
        key: 'name',
        header: 'Team Member',
        sortValue: (admin) => admin.displayName,
        render: (admin) => (
          <div className="min-w-0">
            <p className="font-medium text-slate-900 dark:text-slate-100 truncate">
              {admin.displayName}{' '}
              <span className="ml-1.5 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase text-slate-600 dark:bg-white/10 dark:text-slate-300">
                {admin.role}
              </span>
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {admin.email}
            </p>
          </div>
        ),
      },
      {
        key: 'createdAt',
        header: 'Added',
        align: 'right',
        sortValue: (admin) => admin.createdAt,
        render: (admin) => (
          <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
            {formatShortDate(admin.createdAt)}
          </span>
        ),
      },
    ],
    [],
  );

  const getAdminActions = useCallback(
    (admin: AdminUserRecord): AdminActionItem[] => [
      {
        key: 'email',
        label: 'Send email',
        icon: Mail,
        color: 'info',
        href: `mailto:${admin.email}`,
      },
      {
        key: 'remove',
        label: 'Remove access',
        confirmLabel: 'Confirm remove',
        icon: Trash2,
        color: 'danger',
        separatorBefore: true,
        hidden: !isBootstrappedAdmin || admin.id === user?.id,
        onClick: () => handleRemove(admin.id),
      },
    ],
    [handleRemove, isBootstrappedAdmin, user?.id],
  );

  return (
    <AdminLayout>
      <SEO
        title="Settings – Admin"
        description="Manage dashboard team access and site configuration."
        canonicalPath="/admin/settings"
        noIndex
      />

      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
          Team &amp; Settings
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Manage authorized administrators and review your active site details.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Authorized Admins */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#0B1020]">
            <div className="flex items-center gap-2.5">
              <ShieldCheck
                className="h-4 w-4 text-[#2948D6] dark:text-[#67E8F9]"
                aria-hidden="true"
              />
              <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                Authorized Team Members
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Accounts are stored in Cloudflare D1 with bcrypt-hashed passwords and role-based
              access control.
            </p>

            {error ? (
              <p className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
                {error}
              </p>
            ) : null}
            {message ? (
              <p className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                {message}
              </p>
            ) : null}

            <AdminDataTable
              className="mt-5"
              data={admins}
              columns={adminColumns}
              getRowId={(admin) => admin.id}
              loading={loading}
              loadingRows={3}
              compact
              minWidthClass="min-w-[420px]"
              pagination={{ defaultPageSize: 5, pageSizeOptions: [5, 10, 20] }}
              defaultSort={{ key: 'name', direction: 'asc' }}
              search={{
                placeholder: 'Search team...',
                filterFn: (a, q) =>
                  a.displayName.toLowerCase().includes(q) ||
                  a.email.toLowerCase().includes(q),
              }}
              actions={getAdminActions}
              actionsMenuAriaLabel={(admin) => `Actions for ${admin.displayName}`}
              emptyState={{
                icon: ShieldCheck,
                title: 'No team members found',
                description: 'Add a colleague below with an email and password.',
              }}
            />

            <form
              onSubmit={(e) => void handleAdd(e)}
              className="mt-5 space-y-3 border-t border-slate-200 pt-5 dark:border-white/10"
            >
              <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Add team member
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  required
                  maxLength={VALIDATION_LIMITS.displayName.max}
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Full name"
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#4F79FF] focus:outline-none dark:border-white/15 dark:bg-[#080D1A] dark:text-slate-100"
                />
                <input
                  type="email"
                  required
                  maxLength={VALIDATION_LIMITS.email.max}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#4F79FF] focus:outline-none dark:border-white/15 dark:bg-[#080D1A] dark:text-slate-100"
                />
                <input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password (min 8 chars)"
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#4F79FF] focus:outline-none dark:border-white/15 dark:bg-[#080D1A] dark:text-slate-100"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as 'admin' | 'editor')}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#4F79FF] focus:outline-none dark:border-white/15 dark:bg-[#080D1A] dark:text-slate-100"
                >
                  <option value="admin">Administrator</option>
                  <option value="editor">Editor</option>
                </select>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#2948D6] px-4 py-2 text-xs font-medium text-white hover:bg-[#1F3BB8] disabled:opacity-60 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  {saving ? 'Adding...' : 'Grant access'}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Account & Site Summary */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#0B1020]">
            <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
              Your Session
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Signed in as</dt>
                <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100 break-all">
                  {user?.displayName} ({user?.email})
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Role</dt>
                <dd className="mt-0.5 font-mono text-xs text-slate-700 dark:text-slate-300">
                  {user?.roleLabel} ({user?.role})
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#0B1020]">
            <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
              Active Site Details
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Brand</dt>
                <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                  {SITE_CONFIG.name}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Domain</dt>
                <dd className="mt-0.5 font-mono text-xs text-slate-700 dark:text-slate-300 break-all">
                  {SITE_CONFIG.url}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Public Contact</dt>
                <dd className="mt-0.5 text-slate-700 dark:text-slate-300">{SITE_CONFIG.email}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Headquarters</dt>
                <dd className="mt-0.5 text-slate-700 dark:text-slate-300">{SITE_CONFIG.address}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
