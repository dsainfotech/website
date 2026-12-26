import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../../types';
import { ProjectVisual } from './ProjectVisual';

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <Link
      to={`/portfolio/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-200 hover:border-slate-300 hover:bg-slate-50/60 dark:border-white/10 dark:bg-[#0B1020] dark:hover:border-white/25 dark:hover:bg-[#0E1529]"
    >
      <ProjectVisual
        project={project}
        compact
        className="aspect-[16/9] w-full transition-transform duration-500 ease-out group-hover:scale-[1.015]"
      />

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            <span>{project.category}</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            <span>{project.location}</span>
          </p>

          <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 group-hover:text-[#4169FF] dark:group-hover:text-[#22D3EE] transition-colors">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {project.shortDescription}
          </p>
          {project.technologies.length > 0 ? (
            <p className="mt-3.5 text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
              {project.technologies.slice(0, 3).join(' · ')}
            </p>
          ) : null}
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-4">
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate">
            {project.domain}
          </p>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 group-hover:text-[#4169FF] dark:group-hover:text-[#22D3EE] transition-colors">
            Case study
            <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
