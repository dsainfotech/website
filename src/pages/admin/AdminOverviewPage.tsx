import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Eye,
  Inbox,
  Mail,
  MessageSquareText,
  RefreshCw,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AdminLayout } from '../../components/admin/AdminLayout';
import {
  AdminDataTable,
  AdminDataTableColumn,
  AdminDataTableFilter,
} from '../../components/admin/AdminDataTable';
import { AdminActionItem } from '../../components/admin/AdminActionMenu';
import { AdminStatusLabel } from '../../components/admin/AdminStatus';
import { SEO } from '../../components/common/SEO';
import {
  formatShortDate,
  useFetchCareerApplicationsQuery,
  useFetchContactsQuery,
  useFetchEnquiriesQuery,
} from '../../services/dashboardService';
import { getFriendlyApiErrorMessage } from '../../lib/apiClient';
import { SITE_METRICS } from '../../data';

type FeedItem = {
  id: string;
  kind: 'Enquiry' | 'Contact' | 'Application';
  name: string;
  detail: string;
  status: string;
  date: string | null;
  to: string;
};

export default function AdminOverviewPage() {
  const {
    data: enquiries = [],
    isFetching: enquiriesLoading,
    error: enquiriesError,
    refetch: refetchEnquiries,
  } = useFetchEnquiriesQuery(50);
  const {
    data: contacts = [],
    isFetching: contactsLoading,
    error: contactsError,
    refetch: refetchContacts,
  } = useFetchContactsQuery(50);
  const {
    data: applications = [],
    isFetching: appsLoading,
    error: appsError,
    refetch: refetchApps,
  } = useFetchCareerApplicationsQuery(50);
  const [kindFilter, setKindFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const loading = enquiriesLoading || contactsLoading || appsLoading;
  const rawError = enquiriesError || contactsError || appsError;
  const error = rawError ? getFriendlyApiErrorMessage(rawError) : null;

  const loadData = useCallback(() => {
    void refetchEnquiries();
    void refetchContacts();
    void refetchApps();
  }, [refetchEnquiries, refetchContacts, refetchApps]);

  const newCount = useMemo(() => {
    return (
      enquiries.filter((e) => e.status === 'new').length +
      contacts.filter((c) => c.status === 'new').length +
      applications.filter((a) => a.status === 'new').length
    );
  }, [enquiries, contacts, applications]);

  const chartData = useMemo(
    () => [
      {
        name: 'Enquiries',
        New: enquiries.filter((e) => e.status === 'new').length,
        Active: enquiries.filter((e) => e.status === 'reviewing' || e.status === 'quoted').length,
        Closed: enquiries.filter((e) => e.status === 'won' || e.status === 'archived').length,
      },
      {
        name: 'Contacts',
        New: contacts.filter((c) => c.status === 'new').length,
        Active: contacts.filter((c) => c.status === 'in_progress').length,
        Closed: contacts.filter((c) => c.status === 'replied' || c.status === 'archived').length,
      },
      {
        name: 'Applications',
        New: applications.filter((a) => a.status === 'new').length,
        Active: applications.filter((a) => a.status === 'reviewing' || a.status === 'shortlisted')
          .length,
        Closed: applications.filter((a) => a.status === 'hired' || a.status === 'rejected').length,
      },
    ],
    [enquiries, contacts, applications]
  );

  const combinedFeed = useMemo<FeedItem[]>(() => {
    const combined: FeedItem[] = [
      ...enquiries.map((e) => ({
        id: `enq-${e.id}`,
        kind: 'Enquiry' as const,
        name: e.fullName,
        detail: `${e.companyName} · ${e.serviceRequired}`,
        status: e.status,
        date: e.createdAt,
        to: '/admin/enquiries',
      })),
      ...contacts.map((c) => ({
        id: `cnt-${c.id}`,
        kind: 'Contact' as const,
        name: c.name,
        detail: c.subject,
        status: c.status,
        date: c.createdAt,
        to: '/admin/contacts',
      })),
      ...applications.map((a) => ({
        id: `app-${a.id}`,
        kind: 'Application' as const,
        name: a.fullName,
        detail: a.role,
        status: a.status,
        date: a.createdAt,
        to: '/admin/careers',
      })),
    ];

    return combined.sort(
      (a, b) =>
        (b.date ? new Date(b.date).getTime() : 0) -
        (a.date ? new Date(a.date).getTime() : 0),
    );
  }, [enquiries, contacts, applications]);

  const totalSubmissions = enquiries.length + contacts.length + applications.length;

  const kpis = [
    {
      label: 'Unread / New',
      value: newCount,
      note: 'Awaiting first review',
      to: '/admin/enquiries',
      icon: Inbox,
    },
    {
      label: 'Project Enquiries',
      value: enquiries.length,
      note: `${enquiries.filter((e) => e.status === 'quoted').length} quoted · ${enquiries.filter((e) => e.status === 'won').length} won`,
      to: '/admin/enquiries',
      icon: MessageSquareText,
    },
    {
      label: 'Contact Messages',
      value: contacts.length,
      note: `${contacts.filter((c) => c.status === 'replied').length} replied`,
      to: '/admin/contacts',
      icon: Mail,
    },
    {
      label: 'Career Applications',
      value: applications.length,
      note: `${applications.filter((a) => a.status === 'shortlisted').length} shortlisted`,
      to: '/admin/careers',
      icon: Briefcase,
    },
  ];

  const feedColumns = useMemo<AdminDataTableColumn<FeedItem>[]>(
    () => [
      {
        key: 'name',
        header: 'Sender',
        sortValue: (item) => item.name,
        render: (item) => (
          <Link
            to={item.to}
            className="font-medium text-slate-900 hover:text-[#4169FF] dark:text-slate-100 dark:hover:text-[#22D3EE] whitespace-nowrap"
          >
            {item.name}
          </Link>
        ),
      },
      {
        key: 'kind',
        header: 'Type',
        sortValue: (item) => item.kind,
        render: (item) => (
          <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
            {item.kind}
          </span>
        ),
      },
      {
        key: 'detail',
        header: 'Summary',
        sortValue: (item) => item.detail,
        hideBelow: 'sm',
        render: (item) => (
          <span className="block max-w-xs truncate text-slate-600 dark:text-slate-300">
            {item.detail}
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
        key: 'date',
        header: 'Date',
        align: 'right',
        sortValue: (item) => item.date,
        render: (item) => (
          <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
            {formatShortDate(item.date)}
          </span>
        ),
      },
    ],
    []
  );

  const feedFilters = useMemo<AdminDataTableFilter<FeedItem>[]>(
    () => [
      {
        key: 'kind',
        label: 'Filter by type',
        type: 'select',
        value: kindFilter,
        onChange: setKindFilter,
        includeCounts: true,
        options: [
          { value: 'all', label: 'All types' },
          { value: 'Enquiry', label: 'Enquiries', icon: MessageSquareText },
          { value: 'Contact', label: 'Contacts', icon: Mail },
          { value: 'Application', label: 'Applications', icon: Briefcase },
        ],
        matchRow: (row, val) => row.kind === val,
      },
      {
        key: 'status',
        label: 'Filter by stage',
        type: 'select',
        value: statusFilter,
        onChange: setStatusFilter,
        options: [
          { value: 'all', label: 'All statuses' },
          { value: 'new', label: 'New' },
          { value: 'active', label: 'In Progress / Reviewing' },
          { value: 'closed', label: 'Closed / Done' },
        ],
        matchRow: (row, val) => {
          if (val === 'new') return row.status === 'new';
          if (val === 'active') {
            return ['reviewing', 'in_progress', 'quoted', 'shortlisted'].includes(row.status);
          }
          if (val === 'closed') {
            return ['won', 'replied', 'hired', 'rejected', 'archived'].includes(row.status);
          }
          return true;
        },
      },
    ],
    [kindFilter, statusFilter]
  );

  const getFeedActions = useCallback(
    (item: FeedItem): AdminActionItem[] => [
      {
        key: 'open',
        label: `Open in ${item.kind === 'Enquiry' ? 'Enquiries' : item.kind === 'Contact' ? 'Contacts' : 'Careers'}`,
        icon: Eye,
        color: 'primary',
        to: item.to,
      },
      {
        key: 'queue',
        label: 'View all submissions',
        icon: ArrowRight,
        color: 'default',
        to: item.to,
      },
    ],
    []
  );

  return (
    <AdminLayout
      actions={
        <button
          type="button"
          onClick={() => void loadData()}
          disabled={loading}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-60 dark:border-white/12 dark:text-slate-200 dark:hover:bg-white/[0.06] cursor-pointer whitespace-nowrap"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span className="hidden sm:inline">Refresh</span>
        </button>
      }
    >
      <SEO
        title="Admin Dashboard"
        description="Internal workspace for managing enquiries, contact messages, and career applications."
        canonicalPath="/admin"
        noIndex
      />

      <div className="flex flex-col gap-2">
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
          Dashboard Overview
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Live summary across project enquiries, contact inquiries, and hiring submissions.
        </p>
      </div>

      {error ? (
        <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
          {error}
        </div>
      ) : null}

      {/* KPI Strip */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map(({ label, value, note, to, icon: Icon }) => (
          <Link
            key={label}
            to={to}
            className="group rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300 dark:border-white/10 dark:bg-[#0B1020] dark:hover:border-white/25"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{label}</span>
              <Icon
                className="h-4 w-4 text-slate-400 transition-colors group-hover:text-[#4169FF] dark:group-hover:text-[#22D3EE]"
                aria-hidden="true"
              />
            </div>
            <p className="mt-3 font-display text-3xl font-bold tracking-tight tabular-nums text-slate-950 dark:text-white">
              {loading ? '—' : value}
            </p>
            <p className="mt-1.5 text-xs tabular-nums text-slate-500 dark:text-slate-400">{note}</p>
          </Link>
        ))}
      </div>

      {/* Main Split: Chart + Site Catalog */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-white/10 dark:bg-[#0B1020]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                Pipeline Breakdown
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Submissions grouped by workflow stage
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
              {loading ? '—' : `${totalSubmissions} total`}
            </span>
          </div>

          <div className="mt-6 h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barGap={6}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: '#64748B', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: '#64748B', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  width={32}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(65,105,255,0.06)' }}
                  contentStyle={{
                    borderRadius: 10,
                    border: '1px solid rgba(148,163,184,0.25)',
                    backgroundColor: '#0B1020',
                    color: '#F8FAFC',
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="New" fill="#4169FF" radius={[4, 4, 0, 0]} maxBarSize={36} />
                <Bar dataKey="Active" fill="#D97706" radius={[4, 4, 0, 0]} maxBarSize={36} />
                <Bar dataKey="Closed" fill="#16A34A" radius={[4, 4, 0, 0]} maxBarSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-white/10 dark:bg-[#0B1020]">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
              Site Catalog
            </h2>
            <Link
              to="/admin/catalog"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#4169FF] hover:underline dark:text-[#22D3EE]"
            >
              Browse
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Centralized website records referenced from the site configuration.
          </p>

          <dl className="mt-5 divide-y divide-slate-200 border-t border-slate-200 dark:divide-white/10 dark:border-white/10">
            <div className="flex items-center justify-between py-3.5">
              <dt className="text-sm text-slate-600 dark:text-slate-400">Portfolio Case Studies</dt>
              <dd className="font-mono text-sm font-semibold tabular-nums text-slate-950 dark:text-white">
                {SITE_METRICS.projectCount}
              </dd>
            </div>
            <div className="flex items-center justify-between py-3.5">
              <dt className="text-sm text-slate-600 dark:text-slate-400">Services Listed</dt>
              <dd className="font-mono text-sm font-semibold tabular-nums text-slate-950 dark:text-white">
                {SITE_METRICS.serviceCount}
              </dd>
            </div>
            <div className="flex items-center justify-between py-3.5">
              <dt className="text-sm text-slate-600 dark:text-slate-400">Industries Covered</dt>
              <dd className="font-mono text-sm font-semibold tabular-nums text-slate-950 dark:text-white">
                {SITE_METRICS.industryCount}
              </dd>
            </div>
          </dl>

          <div className="mt-5 flex flex-col gap-2 border-t border-slate-200 pt-5 dark:border-white/10">
            <Link
              to="/get-a-quote"
              className="flex items-center justify-between rounded-lg border border-slate-200 px-3.5 py-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/[0.04]"
            >
              <span>Open public Get a Quote form</span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            </Link>
            <Link
              to="/careers"
              className="flex items-center justify-between rounded-lg border border-slate-200 px-3.5 py-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/[0.04]"
            >
              <span>Open public Careers page</span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Submissions DataTable */}
      <AdminDataTable
        className="mt-6"
        title="Recent Submissions"
        subtitle="Combined queue across enquiries, contact messages, and career applications"
        data={combinedFeed}
        columns={feedColumns}
        getRowId={(item) => item.id}
        loading={loading}
        loadingRows={4}
        minWidthClass="min-w-[640px]"
        defaultSort={{ key: 'date', direction: 'desc' }}
        pagination={{ defaultPageSize: 8, pageSizeOptions: [5, 8, 15, 25] }}
        search={{
          placeholder: 'Search sender or summary...',
          filterFn: (item, q) =>
            item.name.toLowerCase().includes(q) ||
            item.detail.toLowerCase().includes(q) ||
            item.kind.toLowerCase().includes(q),
        }}
        filters={feedFilters}
        actions={getFeedActions}
        actionsMenuAriaLabel={(item) => `Actions for ${item.name}`}
        emptyState={{
          icon: Inbox,
          title: 'No submissions yet',
          description:
            'Submissions from the Contact, Get a Quote, and Careers forms will appear here automatically.',
        }}
      />
    </AdminLayout>
  );
}
