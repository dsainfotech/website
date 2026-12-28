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

  const isOdd = visibleProjects.length % 2 === 1;
  const lastRowStartDesktop = isOdd
    ? visibleProjects.length - 1
    : Math.max(0, visibleProjects.length - 2);

  return (
    <section className="border-b border-slate-200 py-12 sm:py-16 lg:py-20 dark:border-white/10">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            kicker="Selected Work"
            title="Live digital products built for real businesses."
            description={`${SITE_METRICS.projectCount} shipped products across SaaS, AI, EdTech, delivery, media, and legal platforms.`}
          />
          <Link
            to="/portfolio"
            className="inline-flex min-h-[32px] items-center gap-1.5 text-sm font-medium text-[#2948D6] dark:text-[#67E8F9] hover:underline whitespace-nowrap shrink-0"
          >
            View all {SITE_METRICS.projectCount} projects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex max-w-full items-center gap-1 overflow-x-auto rounded-lg bg-slate-100 p-1 dark:bg-[#0B1020]"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => dispatch(setActivePortfolioCategory(cat as ProjectCategory))}
                  className={`min-h-[34px] shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F79FF] ${
                    active
                      ? 'bg-white text-slate-950 shadow-sm dark:bg-[#2948D6] dark:text-white'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <p className="hidden lg:block shrink-0 text-xs text-slate-600 dark:text-slate-400 tabular-nums whitespace-nowrap">
            {`Showing ${visibleProjects.length} of ${totalInScope}`}
          </p>
        </div>

        <motion.div
          key={category}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: EASE_SETTLE }}
          className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#0B1020]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            {visibleProjects.map((project, idx) => {
              const isLastMobile = idx === visibleProjects.length - 1;
              const isLastRowDesktop = idx >= lastRowStartDesktop;
              const isLeftCol = idx % 2 === 0;
              const spanFullOdd = isOdd && isLastMobile;

              return (
                <Link
                  key={project.id}
                  to={`/portfolio/${project.slug}`}
                  className={`group flex items-center gap-4 p-4 sm:px-5 sm:py-4 transition-colors duration-150 hover:bg-slate-50/80 dark:hover:bg-white/[0.03] border-slate-200 dark:border-white/10 ${
                    isLastMobile ? '' : 'border-b'
                  } ${
                    isLastRowDesktop ? 'md:border-b-0' : 'md:border-b'
                  } ${
                    isLeftCol && !spanFullOdd ? 'md:border-r' : ''
                  } ${
                    spanFullOdd ? 'md:col-span-2' : ''
                  }`}
                >
                  <ProjectVisual
                    project={project}
                    compact
                    className="h-14 w-20 sm:h-16 sm:w-24 shrink-0 rounded-lg border border-slate-200/80 dark:border-white/10"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-[15px] sm:text-base font-semibold tracking-tight text-slate-900 dark:text-slate-50 group-hover:text-[#2948D6] dark:group-hover:text-[#67E8F9] transition-colors truncate">
                        {project.title}
                      </h3>
                      <ArrowUpRight
                        className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2948D6] dark:group-hover:text-[#67E8F9]"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-0.5 text-[13px] text-slate-600 dark:text-slate-400 line-clamp-1">
                      {project.shortDescription}
                    </p>

                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 truncate">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono truncate">{project.domain}</span>
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </motion.div>

        {hasOverflow ? (
          <div className="mt-4 flex justify-end">
            <Link
              to="/portfolio"
              className="inline-flex min-h-[28px] items-center gap-1.5 text-xs font-medium text-[#2948D6] dark:text-[#67E8F9] underline underline-offset-2 whitespace-nowrap"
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
