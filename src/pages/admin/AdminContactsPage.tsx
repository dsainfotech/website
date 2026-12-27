import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Archive,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Eye,
  Mail,
  Phone,
  RefreshCw,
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
  const [filteredRows, setFilteredRows] = useState<ContactRecord[]>([]);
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

  const statusSelectOptions = useMemo<AdminSelectOption<ContactStatus>[]>(
    () =>
      CONTACT_STATUSES.map((st) => {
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

  const openRecord = useCallback((record: ContactRecord) => {
    setSelected(record);
    setDraftStatus(record.status);
    setDraftNotes(record.notes ?? '');
    setConfirmDelete(false);
    setFeedback(null);
  }, []);

  const quickUpdateStatus = useCallback(async (record: ContactRecord, nextStatus: ContactStatus) => {
    setError(null);
    try {
      await updateContact(record.id, { status: nextStatus, notes: record.notes ?? '' });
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
      await deleteContact(id);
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
      filteredRows.map((item) => [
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

  const columns = useMemo<AdminDataTableColumn<ContactRecord>[]>(
    () => [
      {
        key: 'sender',
        header: 'Sender',
        sortValue: (item) => item.name,
        render: (item) => (
          <div>
            <p className="font-medium text-slate-950 dark:text-white">{item.name}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{item.email}</p>
          </div>
        ),
      },
      {
        key: 'subject',
        header: 'Subject',
        sortValue: (item) => item.subject,
        render: (item) => (
          <span className="block max-w-md truncate text-slate-700 dark:text-slate-300">
            {item.subject}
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

  const filters = useMemo<AdminDataTableFilter<ContactRecord>[]>(
    () => [
      {
        key: 'status',
        label: 'Filter contacts by status',
        type: 'tabs',
        value: statusFilter,
        onChange: (val) => setStatusFilter(val as 'all' | ContactStatus),
        includeCounts: true,
        options: [
          { value: 'all', label: 'All' },
          ...CONTACT_STATUSES.map((st) => ({ value: st, label: formatStatusLabel(st) })),
        ],
        matchRow: (row, val) => row.status === val,
      },
    ],
    [statusFilter]
  );

  const getRowActions = useCallback(
    (item: ContactRecord): AdminActionItem[] => [
      {
        key: 'view',
        label: 'Read message',
        icon: Eye,
        color: 'primary',
        onClick: () => openRecord(item),
      },
      {
        key: 'reply',
        label: 'Reply by email',
        icon: Mail,
        color: 'info',
        href: `mailto:${item.email}?subject=${encodeURIComponent(`Re: ${item.subject}`)}`,
      },
      {
        key: 'call',
        label: 'Call sender',
        icon: Phone,
        color: 'default',
        href: `tel:${(item.phone ?? '').replace(/[^+\d]/g, '')}`,
        hidden: !item.phone,
      },
      {
        key: 'in-progress',
        label: 'Mark In Progress',
        icon: Clock,
        color: 'warning',
        separatorBefore: true,
        hidden: item.status === 'in_progress',
        onClick: () => quickUpdateStatus(item, 'in_progress'),
      },
      {
        key: 'replied',
        label: 'Mark Replied',
        icon: CheckCircle2,
        color: 'success',
        hidden: item.status === 'replied',
        onClick: () => quickUpdateStatus(item, 'replied'),
      },
      {
        key: 'archive',
        label: 'Archive',
        icon: Archive,
        color: 'default',
        hidden: item.status === 'archived',
        onClick: () => quickUpdateStatus(item, 'archived'),
      },
      {
        key: 'delete',
        label: 'Delete message',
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
      <SEO title="Contacts – Admin" description="Manage contact form messages." canonicalPath="/admin/contacts" noIndex />

      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
          Contact Messages
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Direct messages sent via the public Contact page.
        </p>
      </div>

      <AdminDataTable
        className="mt-6"
        data={items}
        columns={columns}
        getRowId={(item) => item.id}
        loading={loading}
        error={error}
        minWidthClass="min-w-[700px]"
        defaultSort={{ key: 'createdAt', direction: 'desc' }}
        onRowClick={openRecord}
        onFilteredRowsChange={setFilteredRows}
        search={{
          value: search,
          onChange: setSearch,
          placeholder: 'Search sender, email, subject...',
          filterFn: (item, q) =>
            item.name.toLowerCase().includes(q) ||
            item.email.toLowerCase().includes(q) ||
            item.subject.toLowerCase().includes(q) ||
            item.refCode.toLowerCase().includes(q),
        }}
        filters={filters}
        actions={getRowActions}
        actionsMenuAriaLabel={(item) => `Actions for ${item.name}`}
        emptyState={{
          icon: Mail,
          title: 'No contact messages found',
          description:
            items.length === 0
              ? 'Messages submitted through the Contact form will appear here.'
              : 'Try adjusting your search or filter.',
        }}
      />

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
                <AdminSelect
                  id="contact-status"
                  value={draftStatus}
                  onChange={setDraftStatus}
                  options={statusSelectOptions}
                />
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
