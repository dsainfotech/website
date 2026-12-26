import { useId } from 'react';

export function BrandMark({ className = 'h-6 w-6' }: { className?: string }) {
  const gradientId = useId();

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="0"
          y1="0"
          x2="64"
          y2="64"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#4F79FF" />
          <stop offset="100%" stopColor="#2948D6" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill={`url(#${gradientId})`} />
      <rect x="15" y="14.5" width="8.6" height="35" rx="2.4" fill="#67E8F9" />
      <path
        d="M28 14.5H32.8C43.2 14.5 50 21.8 50 32C50 42.2 43.2 49.5 32.8 49.5H28V41.1H32.4C38 41.1 41.4 37.4 41.4 32C41.4 26.6 38 22.9 32.4 22.9H28V14.5Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
