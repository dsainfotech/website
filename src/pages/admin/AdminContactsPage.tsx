import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Download,
  ExternalLink,
  Mail,
  Phone,
  RefreshCw,
  Search,
  Trash2,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { AdminDrawer } from '../../components/admin/AdminDrawer';
import { AdminStatusLabel, formatStatusLabel } from '../../components/admin/AdminStatus';
import { SEO } from '../../components/common/SEO';
import {
  ContactRecord,
  deleteContact,
  exportToCsv,
  fetchContacts,
  formatDateTime,
  formatShortDate,
  updateContact,
} from '../../services/dashboardService';
import { CONTACT_STATUSES, ContactStatus } from '../../config/validation';
import { getFriendlyFirestoreMessage } from '../../lib/firebase';

export default function AdminContactsPage() {
  const [items, setItems] = useState<ContactRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ContactStatus>('all');
  const [selected, setSelected] = useState<ContactRecord | null>(null);
  const [draftStatus, setDraftStatus] = useState<ContactStatus>('new');
  const [draftNotes, setDraftNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchContacts(100);
      setItems(data);
    } catch (err) {
      setError(getFriendlyFirestoreMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.refCode.toLowerCase().includes(q)
      );
    });
  }, [items, search, statusFilter]);

  const openRecord = (record: ContactRecord) => {
    setSelected(record);
    setDraftStatus(record.status);
    setDraftNotes(record.notes ?? '');
    setConfirmDelete(false);
    setFeedback(null);
  };

  const handleSave = async () => {
    if (!selected) return;
    setSaving(true);
    setFeedback(null);
    try {
      await updateContact(selected.id, { status: draftStatus, notes: draftNotes });
      setItems((prev) =>
        prev.map((row) =>
          row.id === selected.id ? { ...row, status: draftStatus, notes: draftNotes } : row
        )
      );
      setSelected((prev) => (prev ? { ...prev, status: draftStatus, notes: draftNotes } : null));
      setFeedback('Changes saved.');
    } catch (err) {
      setFeedback(getFriendlyFirestoreMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      await deleteContact(selected.id);
      setItems((prev) => prev.filter((row) => row.id !== selected.id));
      setSelected(null);
      setConfirmDelete(false);
    } catch (err) {
      setFeedback(getFriendlyFirestoreMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleExport = () => {
    exportToCsv(
      'dsa-infotech-contacts.csv',
      ['Ref', 'Name', 'Email', 'Phone', 'Subject', 'Status', 'Message', 'Created'],
      filtered.map((item) => [
        item.refCode,
        item.name,
        item.email,
        item.phone ?? '',
        item.subject,
        item.status,
        item.message,
        item.createdAt ? item.createdAt.toISOString() : '',
      ])
    );
  };

  return (
    <AdminLayout
      actions={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExport}
            disabled={filtered.length === 0}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-50 dark:border-white/12 dark:text-slate-200 dark:hover:bg-white/[0.06] cursor-pointer whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
          <button
            type="button"
            onClick={() => void load()}
            disabled={loading}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-50 dark:border-white/12 dark:text-slate-200 dark:hover:bg-white/[0.06] cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      }
    >
      <SEO title="Contacts – Admin" description="Manage contact form messages." canonicalPath="/admin/contacts" noIndex />

      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
          Contact Messages
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Direct messages sent via the public Contact page.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Filter contacts by status"
          className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-[#0B1020] w-fit"
        >
          {(['all', ...CONTACT_STATUSES] as const).map((status) => {
            const count =
              status === 'all' ? items.length : items.filter((i) => i.status === status).length;
            const active = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStatusFilter(status)}
                className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-slate-950 shadow-sm dark:bg-[#4169FF] dark:text-white'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <span>{status === 'all' ? 'All' : formatStatusLabel(status)}</span>
                <span className="ml-1.5 font-mono text-[11px] tabular-nums opacity-70">{count}</span>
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
            placeholder="Search sender, email, subject..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#4169FF] focus:outline-none focus:ring-2 focus:ring-[#4169FF]/20 dark:border-white/12 dark:bg-[#0B1020] dark:text-slate-100"
          />
        </div>
      </div>

      {error ? (
        <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
          {error}
        </div>
      ) : null}

      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#0B1020]">
        {loading ? (
          <div className="divide-y divide-slate-200 dark:divide-white/10">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="flex h-12 items-center px-6">
                <div className="h-3.5 w-full max-w-lg animate-pulse rounded bg-slate-200 dark:bg-white/10" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <Mail className="mx-auto h-7 w-7 text-slate-400" aria-hidden="true" />
            <p className="mt-3 text-sm font-medium text-slate-900 dark:text-slate-100">
              No contact messages found
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {items.length === 0
                ? 'Messages submitted through the Contact form will appear here.'
                : 'Try adjusting your search or filter.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3">Sender</th>
                  <th className="px-4 py-3">Subject</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Received</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                {filtered.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => openRecord(item)}
                    className="cursor-pointer transition-colors hover:bg-slate-50/90 dark:hover:bg-white/[0.03]"
                  >
                    <td className="px-5 py-3">
                      <p className="font-medium text-slate-950 dark:text-white">{item.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{item.email}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-300 max-w-md truncate">
                      {item.subject}
                    </td>
                    <td className="px-4 py-3">
                      <AdminStatusLabel status={item.status} />
                    </td>
                    <td className="px-5 py-3 text-right font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {formatShortDate(item.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AdminDrawer
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.name ?? ''}
        subtitle={selected ? `${selected.refCode} · ${formatDateTime(selected.createdAt)}` : undefined}
      >
        {selected ? (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              <a
                href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.subject}`)}`}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-white/12 dark:text-slate-200 dark:hover:bg-white/[0.06]"
              >
                <Mail className="h-3.5 w-3.5" />
                Reply by email
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
              {selected.phone ? (
                <a
                  href={`tel:${selected.phone.replace(/[^+\d]/g, '')}`}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-white/12 dark:text-slate-200 dark:hover:bg-white/[0.06]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {selected.phone}
                </a>
              ) : null}
            </div>

            <div className="border-y border-slate-200 py-5 dark:border-white/10">
              <p className="text-xs text-slate-500 dark:text-slate-400">Subject</p>
              <p className="mt-1 text-base font-semibold text-slate-950 dark:text-white">
                {selected.subject}
              </p>
              <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">Message</p>
              <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                {selected.message}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-status" className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Status
                </label>
                <select
                  id="contact-status"
                  value={draftStatus}
                  onChange={(e) => setDraftStatus(e.target.value as ContactStatus)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#4169FF] focus:outline-none dark:border-white/15 dark:bg-[#080D1A] dark:text-slate-100"
                >
                  {CONTACT_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {formatStatusLabel(st)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-notes" className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Internal Notes
                </label>
                <textarea
                  id="contact-notes"
                  rows={4}
                  maxLength={2000}
                  value={draftNotes}
                  onChange={(e) => setDraftNotes(e.target.value)}
                  placeholder="Log reply summary or next action..."
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#4169FF] focus:outline-none dark:border-white/15 dark:bg-[#080D1A] dark:text-slate-100"
                />
              </div>

              {feedback ? (
                <p className="text-xs text-slate-600 dark:text-slate-300">{feedback}</p>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => void handleSave()}
                  disabled={saving}
                  className="inline-flex min-h-[40px] items-center rounded-lg bg-[#4169FF] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#3358E6] disabled:opacity-60 cursor-pointer"
                >
                  {saving ? 'Saving...' : 'Save changes'}
                </button>

                {confirmDelete ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void handleDelete()}
                      disabled={saving}
                      className="rounded-lg bg-rose-600 px-3 py-2 text-xs font-medium text-white hover:bg-rose-700 cursor-pointer"
                    >
                      Confirm delete
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 dark:border-white/12 dark:text-slate-300 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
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
    </AdminLayout>
  );
}
