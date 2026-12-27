import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  Mail,
  MessageSquareText,
  Phone,
  RefreshCw,
  Send,
  Trash2,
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
  const [filteredRows, setFilteredRows] = useState<EnquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | EnquiryStatus>('all');
  const [budgetFilter, setBudgetFilter] = useState<string>('all');
  const [channelFilter, setChannelFilter] = useState<string>('all');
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

  const statusSelectOptions = useMemo<AdminSelectOption<EnquiryStatus>[]>(
    () =>
      ENQUIRY_STATUSES.map((st) => {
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

  const budgetOptions = useMemo<AdminSelectOption<string>[]>(() => {
    const unique = Array.from(new Set(items.map((i) => i.budgetRange).filter(Boolean))).sort();
    return [
      { value: 'all', label: 'All budgets' },
      ...unique.map((budget) => ({ value: budget, label: budget })),
    ];
  }, [items]);

  const channelOptions = useMemo<AdminSelectOption<string>[]>(
    () => [
      { value: 'all', label: 'All channels' },
      { value: 'Email', label: 'Email' },
      { value: 'Phone', label: 'Phone' },
      { value: 'Video Call', label: 'Video Call' },
    ],
    []
  );

  const openRecord = useCallback((record: EnquiryRecord) => {
    setSelected(record);
    setDraftStatus(record.status);
    setDraftNotes(record.notes ?? '');
    setConfirmDelete(false);
    setFeedback(null);
  }, []);

  const quickUpdateStatus = useCallback(async (record: EnquiryRecord, nextStatus: EnquiryStatus) => {
    setError(null);
    try {
      await updateEnquiry(record.id, { status: nextStatus, notes: record.notes ?? '' });
      setItems((prev) =>
        prev.map((row) => (row.id === record.id ? { ...row, status: nextStatus } : row))
      );
      setSelected((prev) =>
        prev && prev.id === record.id ? { ...prev, status: nextStatus } : prev
      );
    } catch (err) {
      setError(getFriendlyFirestoreMessage(err));
    }
  }, []);

  const deleteRecordById = useCallback(async (id: string) => {
    setError(null);
    try {
      await deleteEnquiry(id);
      setItems((prev) => prev.filter((row) => row.id !== id));
      setSelected((prev) => (prev && prev.id === id ? null : prev));
    } catch (err) {
      setError(getFriendlyFirestoreMessage(err));
    }
  }, []);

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
    const source = filteredRows;
    exportToCsv(
      'dsa-infotech-enquiries.csv',
      ['Ref', 'Full Name', 'Company', 'Email', 'Phone', 'Service', 'Budget', 'Timeline', 'Channel', 'Status', 'Created'],
      source.map((item) => [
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

  const columns = useMemo<AdminDataTableColumn<EnquiryRecord>[]>(
    () => [
      {
        key: 'client',
        header: 'Client',
        sortValue: (item) => item.fullName,
        render: (item) => (
          <div>
            <p className="font-medium text-slate-950 dark:text-white">{item.fullName}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{item.companyName}</p>
          </div>
        ),
      },
      {
        key: 'service',
        header: 'Service',
        sortValue: (item) => item.serviceRequired,
        render: (item) => (
          <span className="text-slate-700 dark:text-slate-300">{item.serviceRequired}</span>
        ),
      },
      {
        key: 'budget',
        header: 'Budget',
        sortValue: (item) => item.budgetRange,
        hideBelow: 'md',
        render: (item) => (
          <span className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300 whitespace-nowrap">
            {item.budgetRange}
          </span>
        ),
      },
      {
        key: 'timeline',
        header: 'Timeline',
        sortValue: (item) => item.timeline,
        hideBelow: 'lg',
        render: (item) => (
          <span className="text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
            {item.timeline}
          </span>
        ),
      },
      {
        key: 'status',
        header: 'Status',
        sortValue: (item) => item.status,
        render: (item) => <AdminStatusLabel status={item.status} />,
      },
      {
        key: 'createdAt',
        header: 'Received',
        align: 'right',
        sortValue: (item) => item.createdAt,
        render: (item) => (
          <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
            {formatShortDate(item.createdAt)}
          </span>
        ),
      },
    ],
    []
  );

  const filters = useMemo<AdminDataTableFilter<EnquiryRecord>[]>(
    () => [
      {
        key: 'status',
        label: 'Filter enquiries by status',
        type: 'tabs',
        value: statusFilter,
        onChange: (val) => setStatusFilter(val as 'all' | EnquiryStatus),
        includeCounts: true,
        options: [
          { value: 'all', label: 'All' },
          ...ENQUIRY_STATUSES.map((st) => ({ value: st, label: formatStatusLabel(st) })),
        ],
        matchRow: (row, val) => row.status === val,
      },
      {
        key: 'budget',
        label: 'Filter by budget',
        type: 'select',
        value: budgetFilter,
        onChange: setBudgetFilter,
        options: budgetOptions,
        matchRow: (row, val) => row.budgetRange === val,
      },
      {
        key: 'channel',
        label: 'Filter by contact channel',
        type: 'select',
        value: channelFilter,
        onChange: setChannelFilter,
        options: channelOptions,
        matchRow: (row, val) => row.preferredContact === val,
      },
    ],
    [budgetFilter, budgetOptions, channelFilter, channelOptions, statusFilter]
  );

  const getRowActions = useCallback(
    (item: EnquiryRecord): AdminActionItem[] => [
      {
        key: 'view',
        label: 'View details',
        icon: Eye,
        color: 'primary',
        onClick: () => openRecord(item),
      },
      {
        key: 'email',
        label: 'Email client',
        icon: Mail,
        color: 'info',
        href: `mailto:${item.email}?subject=${encodeURIComponent(`Re: ${item.serviceRequired} enquiry (${item.refCode})`)}`,
      },
      {
        key: 'call',
        label: 'Call client',
        icon: Phone,
        color: 'default',
        href: `tel:${item.phone.replace(/[^+\d]/g, '')}`,
        hidden: !item.phone,
      },
      {
        key: 'mark-quoted',
        label: 'Mark as Quoted',
        icon: Send,
        color: 'warning',
        separatorBefore: true,
        hidden: item.status === 'quoted',
        onClick: () => quickUpdateStatus(item, 'quoted'),
      },
      {
        key: 'mark-won',
        label: 'Mark as Won',
        icon: CheckCircle2,
        color: 'success',
        hidden: item.status === 'won',
        onClick: () => quickUpdateStatus(item, 'won'),
      },
      {
        key: 'delete',
        label: 'Delete enquiry',
        confirmLabel: 'Confirm delete',
        icon: Trash2,
        color: 'danger',
        separatorBefore: true,
        onClick: () => deleteRecordById(item.id),
      },
    ],
    [deleteRecordById, openRecord, quickUpdateStatus]
  );

  return (
    <AdminLayout
      actions={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExport}
            disabled={filteredRows.length === 0}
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

      <AdminDataTable
        className="mt-6"
        data={items}
        columns={columns}
        getRowId={(item) => item.id}
        loading={loading}
        error={error}
        minWidthClass="min-w-[780px]"
        defaultSort={{ key: 'createdAt', direction: 'desc' }}
        onRowClick={openRecord}
        onFilteredRowsChange={setFilteredRows}
        search={{
          value: search,
          onChange: setSearch,
          placeholder: 'Search name, company, service...',
          filterFn: (item, q) =>
            item.fullName.toLowerCase().includes(q) ||
            item.companyName.toLowerCase().includes(q) ||
            item.email.toLowerCase().includes(q) ||
            item.serviceRequired.toLowerCase().includes(q) ||
            item.refCode.toLowerCase().includes(q),
        }}
        filters={filters}
        actions={getRowActions}
        actionsMenuAriaLabel={(item) => `Actions for ${item.fullName}`}
        emptyState={{
          icon: MessageSquareText,
          title: 'No enquiries match your view',
          description:
            items.length === 0
              ? 'When someone submits the Get a Quote form, their brief appears here.'
              : 'Try clearing your search or selecting another filter.',
        }}
      />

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
                <AdminSelect
                  id="enquiry-status"
                  value={draftStatus}
                  onChange={setDraftStatus}
                  options={statusSelectOptions}
                />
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
