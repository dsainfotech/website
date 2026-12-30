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
        <p className="text-[13px] font-medium text-[#2948D6] dark:text-[#67E8F9] tracking-[-0.005em]">
          {kicker}
        </p>
      ) : null}
      <h2 className="font-display text-[clamp(1.65rem,3vw,2.5rem)] font-semibold tracking-[-0.03em] text-slate-950 dark:text-slate-50 leading-[1.12]">
        {title}
      </h2>
      {description ? (
        <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-400 leading-[1.6] max-w-[58ch]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
