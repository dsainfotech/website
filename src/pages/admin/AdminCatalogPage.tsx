import { useCallback, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, ExternalLink, FolderKanban, Globe, Layers } from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import {
  AdminDataTable,
  AdminDataTableColumn,
  AdminDataTableFilter,
} from '../../components/admin/AdminDataTable';
import { AdminActionItem } from '../../components/admin/AdminActionMenu';
import { SEO } from '../../components/common/SEO';
import { PROJECTS_DATA, SERVICES_DATA, SITE_CONFIG } from '../../data';
import type { ProjectItem, ServiceItem } from '../../types';

type CatalogTab = 'projects' | 'services';

export default function AdminCatalogPage() {
  const projects = PROJECTS_DATA;
  const projectsLoading = false;
  const services = SERVICES_DATA;
  const servicesLoading = false;
  const [tab, setTab] = useState<CatalogTab>('projects');
  const [projectCategory, setProjectCategory] = useState('all');
  const [projectFeatured, setProjectFeatured] = useState('all');
  const [serviceCategory, setServiceCategory] = useState('all');
  const [serviceFeatured, setServiceFeatured] = useState('all');
  const [copiedNote, setCopiedNote] = useState<string | null>(null);

  const copyUrl = useCallback(async (path: string, label: string) => {
    try {
      await navigator.clipboard.writeText(`${SITE_CONFIG.url}${path}`);
      setCopiedNote(`Copied link for ${label}`);
      setTimeout(() => setCopiedNote(null), 2000);
    } catch {
      // ignore clipboard errors
    }
  }, []);

  const projectColumns = useMemo<AdminDataTableColumn<ProjectItem>[]>(
    () => [
      {
        key: 'title',
        header: 'Project',
        sortValue: (p) => p.title,
        render: (p) => (
          <Link
            to={`/portfolio/${p.slug}`}
            className="font-medium text-slate-950 hover:text-[#2948D6] dark:text-white dark:hover:text-[#67E8F9]"
          >
            {p.title}
          </Link>
        ),
      },
      {
        key: 'category',
        header: 'Category',
        sortValue: (p) => p.category,
        render: (p) => <span className="text-xs text-slate-600 dark:text-slate-400">{p.category}</span>,
      },
      {
        key: 'domain',
        header: 'Domain',
        sortValue: (p) => p.domain,
        hideBelow: 'md',
        render: (p) => <span className="font-mono text-xs text-slate-500 dark:text-slate-400">{p.domain}</span>,
      },
      {
        key: 'featured',
        header: 'Featured',
        sortValue: (p) => Boolean(p.featured),
        render: (p) => (
          <span
            className={`text-xs font-medium ${
              p.featured ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {p.featured ? 'Yes' : 'No'}
          </span>
        ),
      },
    ],
    []
  );

  const projectFilters = useMemo<AdminDataTableFilter<ProjectItem>[]>(() => {
    const categories = Array.from(new Set(projects.map((p) => p.category))).sort();
    return [
      {
        key: 'category',
        label: 'Filter projects by category',
        type: 'select',
        value: projectCategory,
        onChange: setProjectCategory,
        includeCounts: true,
        options: [
          { value: 'all', label: 'All categories' },
          ...categories.map((cat) => ({ value: cat, label: cat })),
        ],
        matchRow: (row, val) => row.category === val,
      },
      {
        key: 'featured',
        label: 'Filter by featured status',
        type: 'select',
        value: projectFeatured,
        onChange: setProjectFeatured,
        options: [
          { value: 'all', label: 'All projects' },
          { value: 'yes', label: 'Featured only' },
          { value: 'no', label: 'Non-featured' },
        ],
        matchRow: (row, val) => (val === 'yes' ? Boolean(row.featured) : !row.featured),
      },
    ];
  }, [projects, projectCategory, projectFeatured]);

  const getProjectActions = useCallback(
    (p: ProjectItem): AdminActionItem[] => [
      {
        key: 'open',
        label: 'Open case study',
        icon: ExternalLink,
        color: 'primary',
        to: `/portfolio/${p.slug}`,
      },
      {
        key: 'live',
        label: 'Visit live URL',
        icon: Globe,
        color: 'info',
        href: p.liveUrl,
        external: true,
        hidden: !p.liveUrl,
      },
      {
        key: 'copy',
        label: 'Copy page URL',
        icon: Copy,
        color: 'default',
        separatorBefore: true,
        onClick: () => copyUrl(`/portfolio/${p.slug}`, p.title),
      },
    ],
    [copyUrl]
  );

  const serviceColumns = useMemo<AdminDataTableColumn<ServiceItem>[]>(
    () => [
      {
        key: 'title',
        header: 'Service',
        sortValue: (s) => s.title,
        render: (s) => (
          <Link
            to={`/services/${s.slug}`}
            className="font-medium text-slate-950 hover:text-[#2948D6] dark:text-white dark:hover:text-[#67E8F9]"
          >
            {s.title}
          </Link>
        ),
      },
      {
        key: 'category',
        header: 'Category',
        sortValue: (s) => s.category,
        render: (s) => <span className="text-xs text-slate-600 dark:text-slate-400">{s.category}</span>,
      },
      {
        key: 'featured',
        header: 'Featured',
        sortValue: (s) => Boolean(s.featured),
        render: (s) => (
          <span
            className={`text-xs font-medium ${
              s.featured ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {s.featured ? 'Yes' : 'No'}
          </span>
        ),
      },
    ],
    []
  );

  const serviceFilters = useMemo<AdminDataTableFilter<ServiceItem>[]>(() => {
    const categories = Array.from(new Set(services.map((s) => s.category))).sort();
    return [
      {
        key: 'category',
        label: 'Filter services by category',
        type: 'select',
        value: serviceCategory,
        onChange: setServiceCategory,
        includeCounts: true,
        options: [
          { value: 'all', label: 'All categories' },
          ...categories.map((cat) => ({ value: cat, label: cat })),
        ],
        matchRow: (row, val) => row.category === val,
      },
      {
        key: 'featured',
        label: 'Filter by featured status',
        type: 'select',
        value: serviceFeatured,
        onChange: setServiceFeatured,
        options: [
          { value: 'all', label: 'All services' },
          { value: 'yes', label: 'Featured only' },
          { value: 'no', label: 'Non-featured' },
        ],
        matchRow: (row, val) => (val === 'yes' ? Boolean(row.featured) : !row.featured),
      },
    ];
  }, [serviceCategory, serviceFeatured]);

  const getServiceActions = useCallback(
    (s: ServiceItem): AdminActionItem[] => [
      {
        key: 'open',
        label: 'Open service page',
        icon: ExternalLink,
        color: 'primary',
        to: `/services/${s.slug}`,
      },
      {
        key: 'copy',
        label: 'Copy page URL',
        icon: Copy,
        color: 'default',
        onClick: () => copyUrl(`/services/${s.slug}`, s.title),
      },
    ],
    [copyUrl]
  );

  return (
    <AdminLayout>
      <SEO title="Catalog – Admin" description="Browse centralized site projects and services." canonicalPath="/admin/catalog" noIndex />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            Site Catalog
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Reference directory powered directly by your centralized website configuration.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Catalog sections"
          className="flex w-fit flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-[#0B1020]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'projects'}
            onClick={() => setTab('projects')}
            className={`min-h-[34px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
              tab === 'projects'
                ? 'bg-white text-slate-950 shadow-sm dark:bg-[#2948D6] dark:text-white'
                : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            Projects ({projects.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'services'}
            onClick={() => setTab('services')}
            className={`min-h-[34px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
              tab === 'services'
                ? 'bg-white text-slate-950 shadow-sm dark:bg-[#2948D6] dark:text-white'
                : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            Services ({services.length})
          </button>
        </div>
      </div>

      {copiedNote ? (
        <p className="mt-4 text-xs font-medium text-emerald-700 dark:text-emerald-400">
          {copiedNote}
        </p>
      ) : null}

      {tab === 'projects' ? (
        <AdminDataTable
          className="mt-6"
          data={projects}
          loading={projectsLoading}
          columns={projectColumns}
          getRowId={(p) => p.id}
          minWidthClass="min-w-[700px]"
          defaultSort={{ key: 'title', direction: 'asc' }}
          search={{
            placeholder: 'Search projects...',
            filterFn: (p, q) =>
              p.title.toLowerCase().includes(q) ||
              p.category.toLowerCase().includes(q) ||
              p.domain.toLowerCase().includes(q),
          }}
          filters={projectFilters}
          actions={getProjectActions}
          actionsMenuAriaLabel={(p) => `Actions for ${p.title}`}
          emptyState={{
            icon: FolderKanban,
            title: 'No projects match your filter',
            description: 'Try clearing your search or category filter.',
          }}
        />
      ) : (
        <AdminDataTable
          className="mt-6"
          data={services}
          loading={servicesLoading}
          columns={serviceColumns}
          getRowId={(s) => s.slug}
          minWidthClass="min-w-[660px]"
          defaultSort={{ key: 'title', direction: 'asc' }}
          search={{
            placeholder: 'Search services...',
            filterFn: (s, q) =>
              s.title.toLowerCase().includes(q) ||
              s.category.toLowerCase().includes(q),
          }}
          filters={serviceFilters}
          actions={getServiceActions}
          actionsMenuAriaLabel={(s) => `Actions for ${s.title}`}
          emptyState={{
            icon: Layers,
            title: 'No services match your filter',
            description: 'Try clearing your search or category filter.',
          }}
        />
      )}
    </AdminLayout>
  );
}
