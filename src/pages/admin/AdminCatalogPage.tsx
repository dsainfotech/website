import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Search } from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { SEO } from '../../components/common/SEO';
import { INDUSTRIES_DATA, PROJECTS_DATA, SERVICES_DATA } from '../../data';

type CatalogTab = 'projects' | 'services' | 'industries';

export default function AdminCatalogPage() {
  const [tab, setTab] = useState<CatalogTab>('projects');
  const [search, setSearch] = useState('');

  const query = search.trim().toLowerCase();

  const filteredProjects = useMemo(
    () =>
      PROJECTS_DATA.filter(
        (p) =>
          !query ||
          p.title.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.domain.toLowerCase().includes(query)
      ),
    [query]
  );

  const filteredServices = useMemo(
    () =>
      SERVICES_DATA.filter(
        (s) =>
          !query ||
          s.title.toLowerCase().includes(query) ||
          s.category.toLowerCase().includes(query)
      ),
    [query]
  );

  const filteredIndustries = useMemo(
    () =>
      INDUSTRIES_DATA.filter(
        (i) =>
          !query ||
          i.name.toLowerCase().includes(query) ||
          i.description.toLowerCase().includes(query)
      ),
    [query]
  );

  return (
    <AdminLayout>
      <SEO title="Catalog – Admin" description="Browse centralized site projects, services, and industries." canonicalPath="/admin/catalog" noIndex />

      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
          Site Catalog
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Reference directory powered directly by your centralized website configuration.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Catalog sections"
          className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-[#0B1020] w-fit"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'projects'}
            onClick={() => setTab('projects')}
            className={`min-h-[34px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
              tab === 'projects'
                ? 'bg-white text-slate-950 shadow-sm dark:bg-[#4169FF] dark:text-white'
                : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            Projects ({PROJECTS_DATA.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'services'}
            onClick={() => setTab('services')}
            className={`min-h-[34px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
              tab === 'services'
                ? 'bg-white text-slate-950 shadow-sm dark:bg-[#4169FF] dark:text-white'
                : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            Services ({SERVICES_DATA.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'industries'}
            onClick={() => setTab('industries')}
            className={`min-h-[34px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
              tab === 'industries'
                ? 'bg-white text-slate-950 shadow-sm dark:bg-[#4169FF] dark:text-white'
                : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            Industries ({INDUSTRIES_DATA.length})
          </button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search ${tab}...`}
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#4169FF] focus:outline-none focus:ring-2 focus:ring-[#4169FF]/20 dark:border-white/12 dark:bg-[#0B1020] dark:text-slate-100"
          />
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#0B1020]">
        <div className="overflow-x-auto">
          {tab === 'projects' ? (
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3">Project</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Domain</th>
                  <th className="px-4 py-3">Featured</th>
                  <th className="px-5 py-3 text-right">Page</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                {filteredProjects.map((project) => (
                  <tr key={project.id} className="hover:bg-slate-50/80 dark:hover:bg-white/[0.03]">
                    <td className="px-5 py-3 font-medium text-slate-950 dark:text-white">
                      {project.title}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-400">
                      {project.category}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-500 dark:text-slate-400">
                      {project.domain}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-300">
                      {project.featured ? 'Yes' : 'No'}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Link
                        to={`/portfolio/${project.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#4169FF] hover:underline dark:text-[#22D3EE]"
                      >
                        Open
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : tab === 'services' ? (
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3">Service</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Featured</th>
                  <th className="px-5 py-3 text-right">Page</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                {filteredServices.map((service) => (
                  <tr key={service.slug} className="hover:bg-slate-50/80 dark:hover:bg-white/[0.03]">
                    <td className="px-5 py-3 font-medium text-slate-950 dark:text-white">
                      {service.title}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-400">
                      {service.category}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-300">
                      {service.featured ? 'Yes' : 'No'}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Link
                        to={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#4169FF] hover:underline dark:text-[#22D3EE]"
                      >
                        Open
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3">Industry</th>
                  <th className="px-4 py-3">Overview</th>
                  <th className="px-5 py-3 text-right">Solutions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                {filteredIndustries.map((industry) => (
                  <tr key={industry.id} className="hover:bg-slate-50/80 dark:hover:bg-white/[0.03]">
                    <td className="px-5 py-3 font-medium text-slate-950 dark:text-white whitespace-nowrap">
                      {industry.name}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-400 max-w-md truncate">
                      {industry.description}
                    </td>
                    <td className="px-5 py-3 text-right font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                      {industry.keySolutions.length}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
