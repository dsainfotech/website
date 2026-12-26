import { FormEvent, useCallback, useEffect, useState } from 'react';
import { Copy, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { SEO } from '../../components/common/SEO';
import { useAuth } from '../../contexts/AuthContext';
import {
  addAdminUser,
  AdminUserRecord,
  fetchAdmins,
  formatShortDate,
  removeAdminUser,
} from '../../services/dashboardService';
import { BOOTSTRAPPED_ADMIN_EMAIL } from '../../config/validation';
import { getFriendlyFirestoreMessage } from '../../lib/firebase';
import { SITE_CONFIG } from '../../data';

export default function AdminSettingsPage() {
  const { user, isBootstrappedAdmin } = useAuth();
  const [admins, setAdmins] = useState<AdminUserRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [uid, setUid] = useState('');
  const [email, setEmail] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await fetchAdmins();
      setAdmins(list);
    } catch (err) {
      setError(getFriendlyFirestoreMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setMessage(null);
    try {
      await addAdminUser({ uid, email, displayName });
      setUid('');
      setEmail('');
      setDisplayName('');
      setMessage('Administrator added successfully.');
      await load();
    } catch (err) {
      setError(getFriendlyFirestoreMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = async (targetUid: string) => {
    setError(null);
    try {
      await removeAdminUser(targetUid);
      setAdmins((prev) => prev.filter((a) => a.uid !== targetUid));
    } catch (err) {
      setError(getFriendlyFirestoreMessage(err));
    }
  };

  const copyMyUid = async () => {
    if (!user?.uid) return;
    try {
      await navigator.clipboard.writeText(user.uid);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <AdminLayout>
      <SEO title="Settings – Admin" description="Manage dashboard team access and site configuration." canonicalPath="/admin/settings" noIndex />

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
              <ShieldCheck className="h-4 w-4 text-[#4169FF] dark:text-[#22D3EE]" aria-hidden="true" />
              <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                Authorized Administrators
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Primary owner ({BOOTSTRAPPED_ADMIN_EMAIL}) always retains verified access. Add team
              members by their Firebase Auth UID below.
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

            <div className="mt-5 divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/10 dark:border-white/10">
              {loading ? (
                <div className="py-4 text-xs text-slate-500 dark:text-slate-400">Loading...</div>
              ) : admins.length === 0 ? (
                <div className="py-4 text-xs text-slate-500 dark:text-slate-400">
                  No additional team administrators added yet.
                </div>
              ) : (
                admins.map((admin) => (
                  <div key={admin.uid} className="flex items-center justify-between gap-4 py-3.5">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                        {admin.displayName}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {admin.email} · Added {formatShortDate(admin.createdAt)}
                      </p>
                    </div>
                    {isBootstrappedAdmin && admin.uid !== user?.uid ? (
                      <button
                        type="button"
                        onClick={() => void handleRemove(admin.uid)}
                        aria-label={`Remove ${admin.displayName}`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    ) : null}
                  </div>
                ))
              )}
            </div>

            <form onSubmit={(e) => void handleAdd(e)} className="mt-5 space-y-3">
              <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Add administrator
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Full name"
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#4169FF] focus:outline-none dark:border-white/15 dark:bg-[#080D1A] dark:text-slate-100"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Verified email address"
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#4169FF] focus:outline-none dark:border-white/15 dark:bg-[#080D1A] dark:text-slate-100"
                />
              </div>
              <input
                type="text"
                required
                value={uid}
                onChange={(e) => setUid(e.target.value)}
                placeholder="Firebase Auth UID"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900 focus:border-[#4169FF] focus:outline-none dark:border-white/15 dark:bg-[#080D1A] dark:text-slate-100"
              />
              <button
                type="submit"
                disabled={saving}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#4169FF] px-4 py-2 text-xs font-medium text-white hover:bg-[#3358E6] disabled:opacity-60 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                {saving ? 'Adding...' : 'Grant admin access'}
              </button>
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
                  {user?.email}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">User ID (UID)</dt>
                <dd className="mt-1 flex items-center gap-2">
                  <span className="font-mono text-xs text-slate-700 dark:text-slate-300 truncate">
                    {user?.uid}
                  </span>
                  <button
                    type="button"
                    onClick={() => void copyMyUid()}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#4169FF] hover:underline dark:text-[#22D3EE] shrink-0 cursor-pointer"
                  >
                    <Copy className="h-3 w-3" />
                    {copied ? 'Copied' : 'Copy'}
                  </button>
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
