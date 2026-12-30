import { Link } from 'react-router-dom';
import { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface SharedProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    'bg-[#2948D6] text-white hover:bg-[#1F3BB8] focus-visible:ring-[#4F79FF]',
  secondary:
    'bg-transparent text-slate-900 border border-slate-300 hover:border-slate-400 hover:bg-slate-50 dark:text-slate-100 dark:border-white/20 dark:hover:border-white/35 dark:hover:bg-white/[0.04] focus-visible:ring-[#4F79FF]',
  ghost:
    'text-slate-700 hover:text-slate-950 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/[0.06] focus-visible:ring-[#4F79FF]',
};

const SIZE_CLASSES: Record<Size, string> = {
  sm: 'px-4 py-2 text-[13px] min-h-[38px]',
  md: 'px-5 py-2.5 text-sm min-h-[44px]',
  lg: 'px-6 py-3 text-[15px] min-h-[48px]',
};

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#080D1A] active:scale-[0.99] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: SharedProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`${BASE} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function LinkButton({
  to,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
}: SharedProps & { to: string }) {
  return (
    <Link
      to={to}
      className={`${BASE} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
    >
      {children}
    </Link>
  );
}
