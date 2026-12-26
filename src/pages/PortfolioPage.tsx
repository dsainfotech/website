import { motion } from 'framer-motion';
import { buildBreadcrumbSchema, SEO, SITE_URL } from '../components/common/SEO';
import { EASE_SETTLE, PageTransition } from '../components/animations/MotionPrimitives';
import { ProjectCard } from '../components/cards/ProjectCard';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { setActivePortfolioCategory } from '../app/uiSlice';
import { PROJECTS_DATA, PROJECT_CATEGORIES, SITE_CONFIG, SITE_METRICS } from '../data';
import { useGetProjectsQuery } from '../services/portfolioApi';
import { ProjectCategory } from '../types';

export default function PortfolioPage() {
  const dispatch = useAppDispatch();
  const category = useAppSelector((state) => state.ui.activePortfolioCategory);
  const { data: projects = [], isLoading } = useGetProjectsQuery(category);

  return (
    <PageTransition>
      <SEO
        title={`Portfolio – ${SITE_METRICS.projectCount} Live Digital Projects`}
        description={`Explore ${SITE_METRICS.projectCount} live projects built by ${SITE_CONFIG.name} across SaaS, AI, EdTech, delivery, wellness, healthcare, news, and legal sectors.`}
        canonicalPath={SITE_CONFIG.routes.portfolio}
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: `${SITE_CONFIG.name} Portfolio`,
            url: `${SITE_URL}${SITE_CONFIG.routes.portfolio}`,
            description:
              'Live digital products delivered across SaaS, AI, EdTech, on-demand delivery, wellness, healthcare, news, and legal advisory.',
          },
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Delivered Projects',
            itemListElement: projects.map((project, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: project.title,
              url: `${SITE_URL}/portfolio/${project.slug}`,
            })),
          },
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Portfolio', path: '/portfolio' },
          ]),
        ]}
      />

      <section className="border-b border-slate-200 dark:border-white/10 py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#4169FF] dark:text-[#22D3EE]">
              Portfolio
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 dark:text-white leading-[1.1]">
              Live projects shipped for real businesses.
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Web platforms, SaaS &amp; AI tools, EdTech portals, news publications, healthcare sites, and on-demand delivery ecosystems built for organizations across Nepal and internationally.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter portfolio projects"
            className="mt-10 flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-[#0B1020] w-fit"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const active = category === cat;
              const count =
                cat === 'All'
                  ? PROJECTS_DATA.length
                  : PROJECTS_DATA.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => dispatch(setActivePortfolioCategory(cat as ProjectCategory))}
                  className={`min-h-[36px] rounded-md px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-slate-950 shadow-sm dark:bg-[#4169FF] dark:text-white'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  <span>{cat}</span>
                  <span className="ml-1.5 font-mono text-[11px] tabular-nums opacity-70">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {isLoading ? (
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((k) => (
                <div key={k} className="h-[380px] rounded-xl bg-slate-100 dark:bg-[#0B1020]" />
              ))}
            </div>
          ) : (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE_SETTLE }}
              className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </motion.div>
          )}
        </div>
      </section>

      <FinalCtaSection />
    </PageTransition>
  );
}
