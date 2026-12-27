import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { buildBreadcrumbSchema, SEO, SITE_URL } from '../components/common/SEO';
import { PageTransition } from '../components/animations/MotionPrimitives';
import { LinkButton } from '../components/ui/Button';
import { ProjectCard } from '../components/cards/ProjectCard';
import { ProjectVisual } from '../components/cards/ProjectVisual';
import { TechIcon } from '../components/common/TechIcon';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import { useGetProjectBySlugQuery } from '../services/portfolioApi';
import { SITE_CONFIG, getOtherProjects } from '../data';

export default function PortfolioDetailsPage() {
  const { slug = '' } = useParams();
  const { data: project, isLoading } = useGetProjectBySlugQuery(slug);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24">
        <div className="h-12 w-96 rounded-lg bg-slate-100 dark:bg-[#0B1020]" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-28 text-center">
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
          Project not found
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400">
          Browse our portfolio directory to view our delivered client projects.
        </p>
        <div className="mt-8">
          <LinkButton to="/portfolio">Back to Portfolio</LinkButton>
        </div>
      </div>
    );
  }

  const others = getOtherProjects(project.slug, SITE_CONFIG.limits.relatedProjects);

  return (
    <PageTransition>
      <SEO
        title={`${project.title} – Case Study`}
        description={project.shortDescription}
        canonicalPath={`/portfolio/${project.slug}`}
        image={project.image || undefined}
        imageAlt={`${project.title} – ${project.domain}`}
        type="article"
        keywords={[
          project.title,
          project.category,
          'case study',
          SITE_CONFIG.name,
          project.location,
        ]}
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: project.title,
            headline: `${project.title} – ${project.category} Case Study`,
            description: project.shortDescription,
            url: `${SITE_URL}/portfolio/${project.slug}`,
            sameAs: project.liveUrl,
            genre: project.category,
            inLanguage: 'en',
            keywords: `${project.title}, ${project.category}, ${project.location}`,
            locationCreated: {
              '@type': 'Place',
              name: project.location,
            },
            ...(project.image ? { image: project.image } : {}),
            creator: {
              '@type': 'Organization',
              '@id': SITE_CONFIG.schemaIds.organization,
              name: SITE_CONFIG.name,
            },
          },
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Portfolio', path: '/portfolio' },
            { name: project.title, path: `/portfolio/${project.slug}` },
          ]),
        ]}
      />

      <section className="border-b border-slate-200 dark:border-white/10 py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Projects</span>
          </Link>

          <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                <span>{project.category}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span>{project.location}</span>
              </p>
              <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 dark:text-white leading-[1.1]">
                {project.title}
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                {project.fullOverview}
              </p>
            </div>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#4169FF] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#3358E6] whitespace-nowrap shrink-0 w-fit"
            >
              <span>Visit Live Site</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 border-y border-slate-200 py-6 dark:border-white/10">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Client</p>
              <p className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-white">
                {project.client}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Category</p>
              <p className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-white">
                {project.category}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Location</p>
              <p className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-white">
                {project.location}
              </p>
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-500 dark:text-slate-400">Website</p>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block break-all font-mono text-sm text-[#4169FF] dark:text-[#22D3EE] hover:underline"
              >
                {project.domain}
              </a>
            </div>
          </div>

          <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
            <ProjectVisual
              project={project}
              className="aspect-[16/9] max-h-[520px] w-full"
            />
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-10">
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  Project Context
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.challenge}
                </p>
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  Solution Delivered
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.solution}
                </p>
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                  Capabilities &amp; Stack
                </h2>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 dark:border-white/10 dark:bg-[#0B1020] dark:text-slate-300"
                    >
                      <TechIcon
                        name={tech}
                        className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400"
                      />
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-[#F7F9FC] p-6 sm:p-7 dark:border-white/10 dark:bg-[#0B1020]">
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  Key Highlights
                </h2>
                <div className="mt-6 space-y-5 divide-y divide-slate-200 dark:divide-white/10">
                  {project.highlights.map((item, idx) => (
                    <div key={item.title} className={idx > 0 ? 'pt-5' : ''}>
                      <p className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                        {item.title}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex flex-col gap-3">
                  <LinkButton to="/get-a-quote" className="w-full">
                    <span>Start a Similar Project</span>
                    <ArrowRight className="h-4 w-4" />
                  </LinkButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-8">
            More live projects
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((item) => (
              <ProjectCard key={item.id} project={item} />
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </PageTransition>
  );
}
