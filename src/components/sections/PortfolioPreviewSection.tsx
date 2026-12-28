import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { setActivePortfolioCategory } from '../../app/uiSlice';
import { PROJECT_CATEGORIES, SITE_METRICS, getProjectsByCategory } from '../../data';
import { SectionHeading } from '../common/SectionHeading';
import { ProjectCard } from '../cards/ProjectCard';
import { ProjectVisual } from '../cards/ProjectVisual';
import { ProjectCategory } from '../../types';
import { EASE_SETTLE } from '../animations/MotionPrimitives';

export function PortfolioPreviewSection() {
  const dispatch = useAppDispatch();
  const category = useAppSelector((state) => state.ui.activePortfolioCategory);
  const projects = getProjectsByCategory(category);

  const isAll = category === 'All';
  const featuredList = isAll ? projects.filter((p) => p.featured) : projects;

  // Keep the homepage tight: 1 compact spotlight + 3 cards on "All",
  // spotlight for single-match categories, or up to 3 balanced cards otherwise.
  const leadProject =
    isAll || featuredList.length === 1 ? featuredList[0] : undefined;
  const gridProjects = isAll
    ? featuredList.slice(1, 4)
    : featuredList.length === 1
      ? []
      : featuredList.slice(0, 3);
  const hasOverflow = !isAll && featuredList.length > 3;

  const gridColsClass =
    gridProjects.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3';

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
            className="inline-flex min-h-[32px] items-center gap-1.5 text-sm font-medium text-[#2F54EB] dark:text-[#22D3EE] hover:underline whitespace-nowrap shrink-0"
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
                  className={`min-h-[34px] shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4169FF] ${
                    active
                      ? 'bg-white text-slate-950 shadow-sm dark:bg-[#4169FF] dark:text-white'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <p className="hidden lg:block shrink-0 text-xs text-slate-600 dark:text-slate-400 tabular-nums whitespace-nowrap">
            {`Showing ${(leadProject ? 1 : 0) + gridProjects.length} of ${
              isAll ? SITE_METRICS.projectCount : featuredList.length
            }`}
          </p>
        </div>

        <motion.div
          key={category}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: EASE_SETTLE }}
          className="mt-6 space-y-5"
        >
          {leadProject ? (
            <Link
              to={`/portfolio/${leadProject.slug}`}
              className="group grid grid-cols-1 items-stretch overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-200 hover:border-slate-300 hover:bg-slate-50/50 lg:grid-cols-12 dark:border-white/10 dark:bg-[#0B1020] dark:hover:border-white/25 dark:hover:bg-[#0E1529]"
            >
              <div className="overflow-hidden lg:col-span-5">
                <ProjectVisual
                  project={leadProject}
                  compact
                  className="aspect-[16/9] w-full lg:aspect-auto lg:h-full lg:min-h-[220px] lg:max-h-[268px] transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                />
              </div>
              <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-7 lg:px-7 lg:py-6">
                <div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 truncate">
                    <span>{isAll ? 'Featured Case Study' : leadProject.category}</span>
                    {isAll ? (
                      <>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span>{leadProject.category}</span>
                      </>
                    ) : null}
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{leadProject.location}</span>
                  </p>

                  <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white group-hover:text-[#4169FF] dark:group-hover:text-[#22D3EE] transition-colors">
                    {leadProject.title}
                  </h3>

                  <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">
                    {leadProject.shortDescription}
                  </p>

                  {leadProject.highlights.length > 0 ? (
                    <p className="mt-3 text-xs font-medium text-slate-700 dark:text-slate-300 line-clamp-1">
                      {leadProject.highlights
                        .slice(0, 2)
                        .map((item) => item.title)
                        .join(' · ')}
                    </p>
                  ) : null}
                </div>

                <div className="mt-4 flex items-center justify-between gap-4 border-t border-slate-100 pt-3.5 dark:border-white/10">
                  <span className="font-mono text-xs text-slate-600 dark:text-slate-400 truncate">
                    {leadProject.domain}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-slate-950 dark:text-white whitespace-nowrap shrink-0 group-hover:text-[#4169FF] dark:group-hover:text-[#22D3EE] transition-colors">
                    Read case study
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          ) : null}

          {gridProjects.length > 0 ? (
            <div className={`grid grid-cols-1 gap-4 sm:gap-5 ${gridColsClass}`}>
              {gridProjects.map((project) => (
                <ProjectCard key={project.id} project={project} compact />
              ))}
            </div>
          ) : null}

          {hasOverflow ? (
            <div className="flex justify-end pt-1">
              <Link
                to="/portfolio"
                className="inline-flex min-h-[28px] items-center gap-1.5 text-xs font-medium text-[#2F54EB] dark:text-[#22D3EE] underline underline-offset-2 whitespace-nowrap"
              >
                Explore all {featuredList.length} {category} projects
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}
