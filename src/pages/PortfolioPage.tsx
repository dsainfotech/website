import { motion } from 'framer-motion';
import { buildBreadcrumbSchema, SEO, SITE_URL } from '../components/common/SEO';
import { EASE_SETTLE, PageTransition } from '../components/animations/MotionPrimitives';
import { ProjectCard } from '../components/cards/ProjectCard';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { setActivePortfolioCategory } from '../app/uiSlice';
import { PROJECTS_DATA, PROJECT_CATEGORIES, SITE_CONFIG, SITE_METRICS, getProjectsByCategory } from '../data';
import { ProjectCategory } from '../types';

export default function PortfolioPage() {
  const dispatch = useAppDispatch();
  const category = useAppSelector((state) => state.ui.activePortfolioCategory);
  const projects = getProjectsByCategory(category);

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

      <section className="border-b border-slate-200 dark:border-white/[0.08] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.06em] uppercase text-[#2948D6] dark:text-[#67E8F9]">
              Portfolio
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.15rem,4vw,3.5rem)] font-semibold tracking-[-0.03em] text-slate-950 dark:text-white leading-[1.08] text-balance">
              Live projects shipped for real businesses.
            </h1>
            <p className="mt-6 text-base sm:text-[17px] leading-[1.68] text-slate-600 dark:text-slate-300 max-w-[58ch]">
              Web platforms, SaaS &amp; AI tools, EdTech portals, news publications, healthcare sites, and on-demand delivery ecosystems built for organizations across Nepal and internationally.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter portfolio projects"
            className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-slate-200 dark:border-white/[0.08]"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const active = category === cat;
              const count =
                cat === 'All'
                  ? PROJECTS_DATA.length
                  : PROJECTS_DATA.filter((p) => p.category === cat).length;
              const catSlug = cat.toLowerCase().replace(/[^a-z0-9]+/g, '-');
              return (
                <button
                  key={cat}
                  id={`portfolio-page-tab-${catSlug}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="portfolio-page-tabpanel"
                  onClick={() => dispatch(setActivePortfolioCategory(cat as ProjectCategory))}
                  className={`relative -mb-px min-h-[40px] border-b-2 pb-3 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'border-[#2948D6] text-slate-950 dark:border-[#67E8F9] dark:text-white'
                      : 'border-transparent text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  <span>{cat}</span>
                  <span className="ml-1.5 font-mono text-[11px] tabular-nums text-slate-600 dark:text-slate-400">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <motion.div
            key={category}
            id="portfolio-page-tabpanel"
            role="tabpanel"
            aria-labelledby={`portfolio-page-tab-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE_SETTLE }}
            className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
          >
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>
        </div>
      </section>

      <FinalCtaSection />
    </PageTransition>
  );
}
