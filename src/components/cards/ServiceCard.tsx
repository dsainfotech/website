import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ServiceItem } from '../../types';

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
}: ServiceCardProps) {
  return (
    <Link
      to={`/services/${service.slug}`}
      className={`group flex h-full flex-col justify-between border-t border-slate-200 pt-6 pb-2 transition-colors duration-200 hover:border-slate-400 dark:border-white/[0.1] dark:hover:border-white/30 ${
        featured ? 'md:pt-8' : ''
      }`}
    >
      <div>
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {service.category}
          </span>
          {typeof index === 'number' ? (
            <span className="text-xs font-mono tabular-nums text-[#2948D6] dark:text-[#67E8F9]">
              {String(index + 1).padStart(2, '0')}
            </span>
          ) : null}
        </div>

        <h3 className="mt-3 font-display text-lg font-semibold tracking-[-0.02em] text-slate-950 dark:text-slate-50 group-hover:text-[#2948D6] dark:group-hover:text-[#67E8F9] transition-colors">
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

      <div className="mt-6 flex items-center justify-between pt-3 text-sm font-medium text-slate-900 dark:text-slate-200 group-hover:text-[#2948D6] dark:group-hover:text-[#67E8F9] transition-colors">
        <span>Explore service</span>
        <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </Link>
  );
}
