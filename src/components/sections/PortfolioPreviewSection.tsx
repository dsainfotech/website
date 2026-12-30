import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { setActivePortfolioCategory } from '../../app/uiSlice';
import { PROJECT_CATEGORIES, SITE_CONFIG, SITE_METRICS, getProjectsByCategory } from '../../data';
import { SectionHeading } from '../common/SectionHeading';
import { ProjectVisual } from '../cards/ProjectVisual';
import { ProjectCategory } from '../../types';
import { EASE_SETTLE } from '../animations/MotionPrimitives';

const MAX_HOME_PROJECTS = SITE_CONFIG.limits.homeFeaturedProjects;

export function PortfolioPreviewSection() {
  const dispatch = useAppDispatch();
  const category = useAppSelector((state) => state.ui.activePortfolioCategory);
  const projects = getProjectsByCategory(category);

  const isAll = category === 'All';
  const matchedList = isAll ? projects.filter((p) => p.featured) : projects;
  const visibleProjects = matchedList.slice(0, MAX_HOME_PROJECTS);
  const totalInScope = isAll ? SITE_METRICS.projectCount : matchedList.length;
  const hasOverflow = !isAll && matchedList.length > MAX_HOME_PROJECTS;

  return (
    <section className="border-b border-slate-200 py-16 sm:py-24 dark:border-white/[0.08]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            kicker="Selected Work"
            title="Shipped digital products in production."
            description={`${SITE_METRICS.projectCount} live projects across SaaS, AI, EdTech, delivery, media, and legal platforms.`}
          />
          <Link
            to="/portfolio"
            className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-slate-900 underline decoration-slate-300 underline-offset-[6px] transition-colors hover:text-[#2948D6] hover:decoration-[#2948D6] dark:text-slate-100 dark:decoration-white/25 dark:hover:text-[#67E8F9] dark:hover:decoration-[#67E8F9] whitespace-nowrap shrink-0"
          >
            View all {SITE_METRICS.projectCount} projects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Underlined Editorial Tabs */}
        <div className="mt-10 flex items-end justify-between gap-6 border-b border-slate-200 dark:border-white/[0.08]">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex max-w-full items-center gap-5 sm:gap-7 overflow-x-auto -mb-px"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const active = category === cat;
              const slug = cat.toLowerCase().replace(/[^a-z0-9]+/g, '-');
              return (
                <button
                  key={cat}
                  id={`portfolio-tab-${slug}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="portfolio-tabpanel"
                  onClick={() => dispatch(setActivePortfolioCategory(cat as ProjectCategory))}
                  className={`relative min-h-[42px] shrink-0 pb-3 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F79FF] rounded-t ${
                    active
                      ? 'text-slate-950 dark:text-white border-b-2 border-[#2948D6] dark:border-[#67E8F9]'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-100 border-b-2 border-transparent'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <p className="hidden lg:block shrink-0 pb-3 text-xs text-slate-600 dark:text-slate-400 tabular-nums whitespace-nowrap">
            {visibleProjects.length} of {totalInScope}
          </p>
        </div>

        {/* Open Hairline-Divided Index Rows */}
        <motion.div
          key={category}
          id="portfolio-tabpanel"
          role="tabpanel"
          aria-labelledby={`portfolio-tab-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: EASE_SETTLE }}
          className="divide-y divide-slate-200 border-b border-slate-200 dark:divide-white/[0.08] dark:border-white/[0.08]"
        >
          {visibleProjects.map((project, idx) => (
            <Link
              key={project.id}
              to={`/portfolio/${project.slug}`}
              className="group grid grid-cols-12 items-center gap-4 py-5 transition-colors duration-150 hover:bg-slate-50/70 sm:gap-6 sm:px-3 sm:-mx-3 sm:rounded-md dark:hover:bg-white/[0.025]"
            >
              <span className="hidden sm:block sm:col-span-1 font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400">
                {String(idx + 1).padStart(2, '0')}
              </span>

              <div className="col-span-3 sm:col-span-2 lg:col-span-1">
                <ProjectVisual
                  project={project}
                  compact
                  className="aspect-[4/3] w-full max-w-[84px] rounded-md"
                />
              </div>

              <div className="col-span-8 sm:col-span-5 lg:col-span-6 min-w-0">
                <h3 className="font-display text-base sm:text-[17px] font-semibold tracking-[-0.02em] text-slate-950 transition-colors group-hover:text-[#2948D6] dark:text-slate-50 dark:group-hover:text-[#67E8F9] truncate">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-[13px] sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-1">
                  {project.shortDescription}
                </p>
              </div>

              <div className="hidden sm:flex sm:col-span-3 lg:col-span-3 flex-col items-end text-right min-w-0">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300 truncate max-w-full">
                  {project.category}
                </span>
                <span className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400 truncate max-w-full">
                  {project.domain}
                </span>
              </div>

              <div className="col-span-1 flex justify-end">
                <ArrowUpRight
                  className="h-4 w-4 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2948D6] dark:text-slate-500 dark:group-hover:text-[#67E8F9]"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </motion.div>

        {hasOverflow ? (
          <div className="mt-5 flex justify-end">
            <Link
              to="/portfolio"
              className="inline-flex min-h-[32px] items-center gap-1.5 text-sm font-medium text-[#2948D6] dark:text-[#67E8F9] underline underline-offset-4 whitespace-nowrap"
            >
              Explore all {matchedList.length} {category} projects
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
