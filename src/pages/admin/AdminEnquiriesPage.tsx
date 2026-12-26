import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Download,
  ExternalLink,
  Mail,
  MessageSquareText,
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
  deleteEnquiry,
  EnquiryRecord,
  exportToCsv,
  fetchEnquiries,
  formatDateTime,
  formatShortDate,
  updateEnquiry,
} from '../../services/dashboardService';
import { ENQUIRY_STATUSES, EnquiryStatus } from '../../config/validation';
import { getFriendlyFirestoreMessage } from '../../lib/firebase';

export default function AdminEnquiriesPage() {
  const [items, setItems] = useState<EnquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | EnquiryStatus>('all');
  const [selected, setSelected] = useState<EnquiryRecord | null>(null);
  const [draftStatus, setDraftStatus] = useState<EnquiryStatus>('new');
  const [draftNotes, setDraftNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchEnquiries(100);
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
        item.fullName.toLowerCase().includes(q) ||
        item.companyName.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.serviceRequired.toLowerCase().includes(q) ||
        item.refCode.toLowerCase().includes(q)
      );
    });
  }, [items, search, statusFilter]);

  const openRecord = (record: EnquiryRecord) => {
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
      await updateEnquiry(selected.id, { status: draftStatus, notes: draftNotes });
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
      await deleteEnquiry(selected.id);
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
      'dsa-infotech-enquiries.csv',
      ['Ref', 'Full Name', 'Company', 'Email', 'Phone', 'Service', 'Budget', 'Timeline', 'Channel', 'Status', 'Created'],
      filtered.map((item) => [
        item.refCode,
        item.fullName,
        item.companyName,
        item.email,
        item.phone,
        item.serviceRequired,
        item.budgetRange,
        item.timeline,
        item.preferredContact,
        item.status,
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
      <SEO title="Enquiries – Admin" description="Manage project quote enquiries." canonicalPath="/admin/enquiries" noIndex />

      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
          Project Enquiries
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Review quote requests submitted through the Get a Quote form.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Filter enquiries by status"
          className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-[#0B1020] w-fit"
        >
          {(['all', ...ENQUIRY_STATUSES] as const).map((status) => {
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
            placeholder="Search name, company, service..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#4169FF] focus:outline-none focus:ring-2 focus:ring-[#4169FF]/20 dark:border-white/12 dark:bg-[#0B1020] dark:text-slate-100"
          />
        </div>
      </div>

      {error ? (
        <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
          {error}
        </div>
      ) : null}

      {/* Table */}
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#0B1020]">
        {loading ? (
          <div className="divide-y divide-slate-200 dark:divide-white/10">
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} className="flex h-12 items-center px-6">
                <div className="h-3.5 w-full max-w-lg animate-pulse rounded bg-slate-200 dark:bg-white/10" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <MessageSquareText className="mx-auto h-7 w-7 text-slate-400" aria-hidden="true" />
            <p className="mt-3 text-sm font-medium text-slate-900 dark:text-slate-100">
              No enquiries match your view
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {items.length === 0
                ? 'When someone submits the Get a Quote form, their brief appears here.'
                : 'Try clearing your search or selecting another status filter.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3">Client</th>
                  <th className="px-4 py-3">Service</th>
                  <th className="px-4 py-3">Budget</th>
                  <th className="px-4 py-3">Timeline</th>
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
                      <p className="font-medium text-slate-950 dark:text-white">{item.fullName}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{item.companyName}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                      {item.serviceRequired}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {item.budgetRange}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
                      {item.timeline}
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

      {/* Detail Drawer */}
      <AdminDrawer
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.fullName ?? ''}
        subtitle={selected ? `${selected.refCode} · ${formatDateTime(selected.createdAt)}` : undefined}
      >
        {selected ? (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              <a
                href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.serviceRequired} enquiry (${selected.refCode})`)}`}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-white/12 dark:text-slate-200 dark:hover:bg-white/[0.06]"
              >
                <Mail className="h-3.5 w-3.5" />
                Email client
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={`tel:${selected.phone.replace(/[^+\d]/g, '')}`}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-white/12 dark:text-slate-200 dark:hover:bg-white/[0.06]"
              >
                <Phone className="h-3.5 w-3.5" />
                {selected.phone}
              </a>
            </div>

            <dl className="grid grid-cols-1 gap-4 border-y border-slate-200 py-5 sm:grid-cols-2 dark:border-white/10">
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Company</dt>
                <dd className="mt-0.5 text-sm font-medium text-slate-900 dark:text-slate-100">{selected.companyName}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Email</dt>
                <dd className="mt-0.5 text-sm font-medium text-slate-900 dark:text-slate-100 break-all">{selected.email}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Service</dt>
                <dd className="mt-0.5 text-sm text-slate-800 dark:text-slate-200">{selected.serviceRequired}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Preferred Contact</dt>
                <dd className="mt-0.5 text-sm text-slate-800 dark:text-slate-200">{selected.preferredContact}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Budget Range</dt>
                <dd className="mt-0.5 font-mono text-sm tabular-nums text-slate-800 dark:text-slate-200">{selected.budgetRange}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Timeline</dt>
                <dd className="mt-0.5 text-sm text-slate-800 dark:text-slate-200">{selected.timeline}</dd>
              </div>
            </dl>

            <div>
              <h3 className="text-xs font-medium text-slate-500 dark:text-slate-400">Project Brief</h3>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                {selected.description}
              </p>
            </div>

            <div className="space-y-4 border-t border-slate-200 pt-5 dark:border-white/10">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="enquiry-status" className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Pipeline Status
                </label>
                <select
                  id="enquiry-status"
                  value={draftStatus}
                  onChange={(e) => setDraftStatus(e.target.value as EnquiryStatus)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#4169FF] focus:outline-none dark:border-white/15 dark:bg-[#080D1A] dark:text-slate-100"
                >
                  {ENQUIRY_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {formatStatusLabel(st)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="enquiry-notes" className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Internal Notes
                </label>
                <textarea
                  id="enquiry-notes"
                  rows={4}
                  maxLength={2000}
                  value={draftNotes}
                  onChange={(e) => setDraftNotes(e.target.value)}
                  placeholder="Add scoping thoughts, proposal links, or follow-up dates..."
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
