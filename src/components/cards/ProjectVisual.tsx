import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../../types';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
  compact?: boolean;
}

const ACCENT_SURFACE: Record<ProjectItem['visualAccent'], string> = {
  electric: 'from-[#080D1A] via-[#13214A] to-[#4F79FF]/50',
  cyan: 'from-[#080D1A] via-[#0D273D] to-[#67E8F9]/35',
  violet: 'from-[#080D1A] via-[#1D1847] to-[#8B5CF6]/45',
  slate: 'from-[#0F172A] via-[#1E293B] to-[#334155]',
};

function ProjectFallbackCard({
  project,
  className,
  compact,
}: {
  project: ProjectItem;
  className: string;
  compact?: boolean;
}) {
  if (compact) {
    const initials = project.title
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? '')
      .join('');

    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${ACCENT_SURFACE[project.visualAccent]} ${className}`}
        role="img"
        aria-label={`${project.title} preview`}
      >
        <span className="relative z-10 font-display text-sm font-semibold tracking-[-0.02em] text-white/95">
          {initials}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br ${ACCENT_SURFACE[project.visualAccent]} p-6 sm:p-8 ${className}`}
      role="img"
      aria-label={`${project.title} preview`}
    >
      <div className="relative z-10 flex items-center justify-between gap-3 border-b border-white/15 pb-3">
        <span className="text-xs font-medium text-white/75 truncate">
          {project.category}
        </span>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-white/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
      </div>

      <div className="relative z-10 mt-auto pt-8">
        <p className="font-display text-2xl sm:text-[26px] font-semibold tracking-[-0.03em] text-white leading-tight">
          {project.title}
        </p>
        <p className="mt-1.5 font-mono text-xs text-white/70 truncate">
          {project.domain}
        </p>
      </div>
    </div>
  );
}

export function ProjectVisual({
  project,
  className = '',
  compact = false,
}: ProjectVisualProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed || !project.image) {
    return <ProjectFallbackCard project={project} className={className} compact={compact} />;
  }

  const isContain = project.imageFit === 'contain';
  const isSvg = project.image.toLowerCase().split('?')[0].endsWith('.svg');
  const resolvedSrc =
    compact && project.image.startsWith('/projects/') && !isSvg
      ? project.image.replace('/projects/', '/projects/thumb/')
      : project.image;

  return (
    <div
      className={`relative overflow-hidden ${
        isContain
          ? `${project.imageBg || 'bg-white dark:bg-[#0B1020]'} flex items-center justify-center ${
              compact ? 'p-2' : 'p-8 sm:p-10 border-b border-slate-100 dark:border-white/5'
            }`
          : isSvg
            ? `bg-[#080D1A] flex items-center justify-center ${
                compact ? '' : 'border-b border-slate-100 dark:border-white/5'
              }`
            : 'bg-slate-100 dark:bg-[#080D1A]'
      } ${className}`}
    >
      {!loaded ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-slate-200/70 dark:bg-white/[0.04]"
        />
      ) : null}
      <img
        src={resolvedSrc}
        alt={`${project.title} – ${project.domain} preview`}
        referrerPolicy="no-referrer"
        loading="lazy"
        decoding="async"
        width={compact ? 240 : 640}
        height={compact ? 180 : 480}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`${
          isContain || isSvg
            ? 'h-full w-full object-contain group-hover:scale-[1.03]'
            : 'h-full w-full object-cover group-hover:scale-[1.04]'
        } transition-[opacity,transform] duration-500 ease-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
