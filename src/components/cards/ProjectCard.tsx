import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../../types';
import { ProjectVisual } from './ProjectVisual';

export function ProjectCard({
  project,
  compact = false,
}: {
  project: ProjectItem;
  compact?: boolean;
}) {
  return (
    <Link
      to={`/portfolio/${project.slug}`}
      className="group flex h-full flex-col border-b border-slate-200 pb-6 transition-colors duration-200 hover:border-slate-400 dark:border-white/[0.08] dark:hover:border-white/25"
    >
      <div className="overflow-hidden rounded-lg border border-slate-200/80 dark:border-white/[0.08]">
        <ProjectVisual
          project={project}
          compact={compact}
          className="aspect-[16/9] w-full"
        />
      </div>

      <div className={`flex flex-1 flex-col justify-between ${compact ? 'pt-4' : 'pt-5'}`}>
        <div>
          <p className="text-xs text-slate-600 dark:text-slate-400 truncate">
            <span>{project.category}</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            <span>{project.location}</span>
          </p>

          <h3
            className={`font-display font-semibold tracking-[-0.02em] text-slate-950 dark:text-slate-50 group-hover:text-[#2948D6] dark:group-hover:text-[#67E8F9] transition-colors ${
              compact ? 'mt-1.5 text-base sm:text-lg leading-snug line-clamp-1' : 'mt-2 text-xl'
            }`}
          >
            {project.title}
          </h3>
          <p
            className={`leading-relaxed text-slate-600 dark:text-slate-400 ${
              compact ? 'mt-1.5 text-[13px] line-clamp-2' : 'mt-2 text-sm'
            }`}
          >
            {project.shortDescription}
          </p>
          {!compact && project.technologies.length > 0 ? (
            <p className="mt-3 text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
              {project.technologies.slice(0, 3).join(' · ')}
            </p>
          ) : null}
        </div>

        <div
          className={`flex items-center justify-between gap-3 ${
            compact ? 'mt-4' : 'mt-5'
          }`}
        >
          <p className="text-xs font-mono text-slate-600 dark:text-slate-400 truncate">
            {project.domain}
          </p>
          <span
            className={`inline-flex items-center gap-1 font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 group-hover:text-[#2948D6] dark:group-hover:text-[#67E8F9] transition-colors ${
              compact ? 'text-xs' : 'text-sm'
            }`}
          >
            Case study
            <ArrowUpRight
              className={`transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                compact ? 'h-3.5 w-3.5' : 'h-4 w-4'
              }`}
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
