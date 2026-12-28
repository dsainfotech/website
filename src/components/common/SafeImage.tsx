import { useState } from 'react';
import { Layers } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackTitle?: string;
  accent?: 'electric' | 'cyan' | 'violet' | 'slate';
  priority?: boolean;
  width?: number;
  height?: number;
}

const ACCENT_STYLES: Record<NonNullable<SafeImageProps['accent']>, string> = {
  electric:
    'from-[#0B1020] via-[#172554] to-[#4F79FF]/40 dark:from-[#0B1020] dark:via-[#14224A] dark:to-[#4F79FF]/35',
  cyan:
    'from-[#0B1020] via-[#0F2942] to-[#67E8F9]/30 dark:from-[#0B1020] dark:via-[#0E2438] dark:to-[#67E8F9]/30',
  violet:
    'from-[#0B1020] via-[#1E1B4B] to-[#8B5CF6]/35 dark:from-[#0B1020] dark:via-[#1D1742] dark:to-[#8B5CF6]/35',
  slate:
    'from-[#1E293B] via-[#334155] to-[#0F172A] dark:from-[#0F172A] dark:via-[#1E293B] dark:to-[#0B1020]',
};

export function SafeImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  containerClassName = '',
  fallbackTitle,
  accent = 'electric',
  priority = false,
  width,
  height,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${ACCENT_STYLES[accent]} ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.16) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="relative z-10 flex flex-col items-center gap-3 px-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white backdrop-blur-sm">
            <Layers className="h-5 w-5" />
          </div>
          {fallbackTitle ? (
            <p className="font-display text-sm font-semibold tracking-tight text-white/95 max-w-[220px]">
              {fallbackTitle}
            </p>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        width={width}
        height={height}
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
}
