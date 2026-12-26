interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  return (
    <div
      className={`${
        align === 'center' ? 'mx-auto text-center items-center' : 'items-start'
      } flex flex-col gap-3 max-w-2xl ${className}`}
    >
      {kicker ? (
        <p className="text-sm font-medium text-[#4169FF] dark:text-[#22D3EE] tracking-tight">
          {kicker}
        </p>
      ) : null}
      <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.14]">
        {title}
      </h2>
      {description ? (
        <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-[62ch]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
