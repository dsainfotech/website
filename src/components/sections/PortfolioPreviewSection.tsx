import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { setActivePortfolioCategory } from '../../app/uiSlice';
import { PROJECT_CATEGORIES, SITE_METRICS } from '../../data';
import { useGetProjectsQuery } from '../../services/portfolioApi';
import { SectionHeading } from '../common/SectionHeading';
import { ProjectCard } from '../cards/ProjectCard';
import { ProjectVisual } from '../cards/ProjectVisual';
import { ProjectCategory } from '../../types';
import { EASE_SETTLE } from '../animations/MotionPrimitives';

export function PortfolioPreviewSection() {
  const dispatch = useAppDispatch();
  const category = useAppSelector((state) => state.ui.activePortfolioCategory);
  const { data: projects = [], isLoading } = useGetProjectsQuery(category);

  const featuredList = category === 'All' ? projects.filter((p) => p.featured) : projects;
  const leadProject = category === 'All' ? featuredList[0] : undefined;
  const gridProjects = category === 'All' ? featuredList.slice(1, 7) : featuredList;

  return (
    <section className="border-b border-slate-200 py-12 sm:py-20 lg:py-24 dark:border-white/10">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            kicker="Selected Work"
            title="Live digital products built for real businesses."
            description={`${SITE_METRICS.projectCount} shipped projects spanning SaaS, AI, EdTech, on-demand delivery, wellness, healthcare, news, and legal advisory.`}
          />
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4169FF] dark:text-[#22D3EE] hover:underline whitespace-nowrap shrink-0"
          >
            View all {SITE_METRICS.projectCount} projects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-8 sm:mt-10 flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-[#0B1020] w-fit"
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
                className={`min-h-[36px] rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4169FF] ${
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

        {isLoading ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((k) => (
              <div
                key={k}
                className="h-[380px] rounded-xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-[#0B1020]"
              />
            ))}
          </div>
        ) : (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE_SETTLE }}
            className="mt-10 space-y-6"
          >
            {leadProject ? (
              <Link
                to={`/portfolio/${leadProject.slug}`}
                className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors duration-200 hover:border-slate-300 hover:bg-slate-50/50 lg:grid-cols-12 dark:border-white/10 dark:bg-[#0B1020] dark:hover:border-white/25 dark:hover:bg-[#0E1529]"
              >
                <div className="lg:col-span-7 overflow-hidden">
                  <ProjectVisual
                    project={leadProject}
                    className="aspect-[16/10] h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      <span>Featured Case Study</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span>{leadProject.category}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span>{leadProject.location}</span>
                    </p>
                    <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white group-hover:text-[#4169FF] dark:group-hover:text-[#22D3EE] transition-colors">
                      {leadProject.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
                      {leadProject.fullOverview}
                    </p>

                    {leadProject.highlights.length > 0 ? (
                      <dl className="mt-6 space-y-3 border-t border-slate-100 pt-5 dark:border-white/10">
                        {leadProject.highlights.slice(0, 2).map((item) => (
                          <div key={item.title}>
                            <dt className="text-sm font-medium text-slate-900 dark:text-slate-100">
                              {item.title}
                            </dt>
                            <dd className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                              {item.detail}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-100 pt-5 dark:border-white/10">
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400 truncate">
                      {leadProject.domain}
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-slate-950 dark:text-white whitespace-nowrap shrink-0 group-hover:text-[#4169FF] dark:group-hover:text-[#22D3EE] transition-colors">
                      Read case study
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ) : null}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {gridProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
