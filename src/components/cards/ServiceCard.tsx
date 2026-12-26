import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ServiceItem } from '../../types';
import { getLucideIcon } from '../../utils/iconMap';

interface ServiceCardProps {
  service: ServiceItem;
  index?: number;
  featured?: boolean;
  onTintedSurface?: boolean;
}

export function ServiceCard({
  service,
  index,
  featured = false,
  onTintedSurface = false,
}: ServiceCardProps) {
  const Icon = getLucideIcon(service.iconName);
  const surfaceClasses = onTintedSurface
    ? 'bg-white hover:border-slate-300 hover:bg-white dark:bg-[#11182C] dark:hover:border-white/25 dark:hover:bg-[#151D35]'
    : 'bg-white hover:border-slate-300 hover:bg-slate-50/70 dark:bg-[#0B1020] dark:hover:border-white/25 dark:hover:bg-[#0E1529]';

  return (
    <Link
      to={`/services/${service.slug}`}
      className={`group flex h-full flex-col justify-between rounded-xl border border-slate-200 p-6 transition-colors duration-200 dark:border-white/10 ${surfaceClasses} ${
        featured ? 'md:p-8' : ''
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors group-hover:border-[#4169FF]/40 group-hover:text-[#4169FF] dark:border-white/12 dark:bg-white/[0.03] dark:text-slate-300 dark:group-hover:border-[#22D3EE]/40 dark:group-hover:text-[#22D3EE]">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </div>
          {typeof index === 'number' ? (
            <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {String(index + 1).padStart(2, '0')}
            </span>
          ) : null}
        </div>

        <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-50 group-hover:text-[#4169FF] dark:group-hover:text-[#22D3EE] transition-colors">
          {service.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {service.summary}
        </p>

        {service.capabilities.length > 0 ? (
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            {service.capabilities.slice(0, featured ? 4 : 3).join(' · ')}
          </p>
        ) : null}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-medium text-slate-800 dark:border-white/8 dark:text-slate-200 group-hover:text-[#4169FF] dark:group-hover:text-[#22D3EE] transition-colors">
        <span>Explore service</span>
        <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </Link>
  );
}
