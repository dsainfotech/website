import type { ReactNode } from 'react';
import {
  Activity,
  BarChart3,
  BookOpen,
  BrainCircuit,
  Calendar,
  Cloud,
  Code2,
  Compass,
  CreditCard,
  Database,
  Globe,
  HardDrive,
  Layers,
  Layout,
  Lock,
  Monitor,
  Newspaper,
  Search,
  Server,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Terminal,
  Webhook,
  Wrench,
} from 'lucide-react';

interface TechIconProps {
  name: string;
  className?: string;
}

const BRAND_SVGS: Record<string, (cls: string) => ReactNode> = {
  react: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={cls}>
      <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="10" ry="4" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
    </svg>
  ),
  nextjs: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true" className={cls}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M9 16V8l7.5 10" />
      <path d="M15 8v5" />
    </svg>
  ),
  typescript: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cls}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6.5 10.5h6M9.5 10.5V17" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M17.5 11.4c-.5-.6-1.2-.9-2-.9-1.2 0-2 .6-2 1.6 0 1 .7 1.3 2 1.7 1.3.4 2.1.8 2.1 1.8 0 1.1-.9 1.8-2.2 1.8-1 0-1.9-.4-2.4-1.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  tailwind: (cls) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cls}>
      <path d="M12 6.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.65 14.5 6.5 12 6.5ZM7 12.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.65 9.5 12.5 7 12.5Z" />
    </svg>
  ),
  vite: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M3 5l9 16L21 5l-9 2.4L3 5Z" />
      <path d="M10.5 6.5l-.8 4.8 3.2-1-.8 4.2 3.4-5.4-3.1.9 1-3.9" strokeLinecap="round" />
    </svg>
  ),
  vue: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M2.5 4.5h4.2L12 13.7l5.3-9.2h4.2L12 20.5 2.5 4.5Z" />
      <path d="M6.7 4.5L12 13.7l5.3-9.2" />
    </svg>
  ),
  angular: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M12 2.5l8.5 3.1-1.3 11.2L12 21.5l-7.2-4.7L3.5 5.6 12 2.5Z" />
      <path d="M8.5 15.8L12 7.2l3.5 8.6M9.7 13.2h4.6" strokeLinecap="round" />
    </svg>
  ),
  nodejs: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M12 2.4l8.3 4.8v9.6L12 21.6l-8.3-4.8V7.2L12 2.4Z" />
      <path d="M9.5 15.5V9.2l5 5.8V8.8" strokeLinecap="round" />
    </svg>
  ),
  nestjs: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M19 6.5c-2.5-.5-5.5.8-7.5 3.2-2-2.4-4.5-3.2-7-2.2 1.8 2.2 2 5 .5 7.5 2 1 4.5.8 6.5-.8 1.5 2 3.8 3.2 6.5 3.3-1-2.5-.5-5.2 1-7.5.5-.8.8-2.2 0-3.5Z" />
    </svg>
  ),
  express: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" className={cls}>
      <path d="M3.5 12h7.5M3.5 12c0-2.8 1.7-4.5 3.8-4.5s3.7 1.7 3.7 4.5M3.5 12c0 2.8 1.7 4.5 3.8 4.5 1.4 0 2.6-.7 3.3-1.8" />
      <path d="M14 7.5l6.5 9M20.5 7.5L14 16.5" />
    </svg>
  ),
  python: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M12 3c-3 0-4.2 1.2-4.2 3.2V8h4.7v1H6.2C4.2 9 3 10.3 3 12.8S4.2 16.5 6.2 16.5H8v-2.2c0-2 1.5-3.3 3.5-3.3h4.2c1.4 0 2.3-1 2.3-2.5V6.2C18 4.2 15.8 3 12 3Z" />
      <path d="M12 21c3 0 4.2-1.2 4.2-3.2V16h-4.7v-1h6.3c2 0 3.2-1.3 3.2-3.8s-1.2-3.7-3.2-3.7H16" />
      <circle cx="9.8" cy="5.8" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="14.2" cy="18.2" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  ),
  django: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true" className={cls}>
      <path d="M11 4.5v11.8c0 1.4-1 2.2-2.8 2.2-1.8 0-3-1.1-3-3.1s1.2-3.2 3.1-3.2c1 0 1.9.4 2.7 1" />
      <path d="M16 9.5v6.8c0 2.1-1.2 3.6-3.3 4" />
      <circle cx="16" cy="5.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  php: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <ellipse cx="12" cy="12" rx="10" ry="6" />
      <path d="M7.5 14.2l.8-4.4h1.6c1 0 1.5.5 1.3 1.4-.2 1-.9 1.5-1.9 1.5H8" />
      <path d="M13 14.2l.8-4.4h1.6c1 0 1.5.5 1.3 1.4-.2 1-.9 1.5-1.9 1.5h-1.3" />
    </svg>
  ),
  laravel: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M4 7l3.5-2 3.5 2v6l4-2.3 3.5 2V16l-7.5 4.4L4 16V7Z" />
      <path d="M4 7l3.5 2L11 7M7.5 9v6M11 13l4 2.3 3.5-2.6" />
    </svg>
  ),
  flutter: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M13.5 2.5L4 12l2.9 2.9L19.3 2.5h-5.8Z" />
      <path d="M13.5 11.5L8.6 16.4l4.9 4.9h5.8l-4.9-4.9 4.9-4.9h-5.8Z" />
    </svg>
  ),
  kotlin: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M4 4h16L12 12l8 8H4V4Z" />
    </svg>
  ),
  swift: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M20 18.5c-4.8 2.2-11.5 1-16-4.2 3.2 1.2 6.1 1.1 7.8.2-3.4-2.2-6-5.5-7.4-8.8 2.6 2.1 5.4 3.5 7.5 4.1-1.3-2-2.6-4.1-3.4-6.3 3.2 2.9 6.6 5.4 9.5 6.8-.3-1.4-.9-2.8-1.7-4.3 3.4 3 4.8 7 3.7 10.2.5.8.6 1.6 0 2.3Z" />
    </svg>
  ),
  android: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M6.5 13a5.5 5.5 0 0 1 11 0v4.5a1.5 1.5 0 0 1-1.5 1.5H8a1.5 1.5 0 0 1-1.5-1.5V13Z" />
      <path d="M6.5 13h11M8.5 7.8L6.8 5.2M15.5 7.8l1.7-2.6" />
      <circle cx="9.8" cy="10.4" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="14.2" cy="10.4" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  ),
  ios: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M12.2 6.8c.2-1.8 1.4-3.2 3-3.5.1 1.7-1.1 3.3-3 3.5Z" />
      <path d="M18 14.5c-.6 2.1-2.1 5.5-3.8 5.5-.9 0-1.4-.6-2.4-.6s-1.6.6-2.4.6c-1.7 0-3.4-3.6-3.9-6.2-.6-3.2 1.2-5.4 3.6-5.4 1 0 1.8.6 2.6.6.7 0 1.8-.6 3-.6 1.2 0 2.5.6 3.2 1.7-2 1.1-1.7 3.7.1 4.4Z" />
    </svg>
  ),
  postgresql: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <ellipse cx="12" cy="6" rx="7.5" ry="3" />
      <path d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" />
      <path d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" />
    </svg>
  ),
  mongodb: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M12 2.5c3.2 3.2 5.2 6.8 5.2 10.6 0 3.3-2 6.2-5.2 7.4-3.2-1.2-5.2-4.1-5.2-7.4C6.8 9.3 8.8 5.7 12 2.5Z" />
      <path d="M12 6.5V22" />
    </svg>
  ),
  redis: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M3 8.5L12 4l9 4.5-9 4.5-9-4.5Z" />
      <path d="M3 12.5l9 4.5 9-4.5" />
      <path d="M3 16.5l9 4.5 9-4.5" />
    </svg>
  ),
  firebase: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M6 17.5L8.2 4.2c.1-.6.9-.7 1.2-.2L12.5 10 15.8 7c.4-.4 1.1-.2 1.2.4L19 17.5 12.5 21 6 17.5Z" />
      <path d="M6 17.5L12.5 10" />
    </svg>
  ),
  graphql: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" />
      <polygon points="12,3 20,16.5 4,16.5" />
    </svg>
  ),
  aws: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M4.5 15.5c3.2 2.4 7.8 3.2 12.8 1.5" />
      <path d="M16.2 15l2.5 1.2-1 2.6" />
      <path d="M6.5 12l2-5.5 2 5.5M7.2 10.2h2.6M13 6.5l1.2 5.5 1.3-4.2 1.3 4.2 1.2-5.5" />
    </svg>
  ),
  gcp: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M7.5 18.5h9a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 6.8 9.2 3.8 3.8 0 0 0 7.5 18.5Z" />
      <path d="M12 11.2a2.5 2.5 0 1 0 2.5 2.5" />
    </svg>
  ),
  cloudflare: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M17.2 18H6.5a3.5 3.5 0 0 1-.4-6.98 5 5 0 0 1 9.64-1.5A3.8 3.8 0 0 1 17.2 18Z" />
      <path d="M18.8 13.5c1.5.2 2.7 1.3 2.7 2.8" />
    </svg>
  ),
  docker: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <rect x="4" y="10" width="3" height="2.8" />
      <rect x="7.5" y="10" width="3" height="2.8" />
      <rect x="11" y="10" width="3" height="2.8" />
      <rect x="7.5" y="6.8" width="3" height="2.8" />
      <rect x="11" y="6.8" width="3" height="2.8" />
      <path d="M2.5 13.2h16c1.5 0 2.5-1 3-2 .8.3 1.4.8 1.5 1.5-.8 3.8-4.2 6.8-10 6.8-5.5 0-9.6-2.5-10.5-6.3Z" />
    </svg>
  ),
  kubernetes: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <polygon points="12,2.5 19.6,6.2 21.5,14.3 16.2,21 7.8,21 2.5,14.3 4.4,6.2" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 5.5V9M18 9.2L14.8 11M16.2 17.5L14 14.5M7.8 17.5L10 14.5M6 9.2l3.2 1.8" />
    </svg>
  ),
  figma: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={cls}>
      <path d="M9.5 3h2.5v6H9.5a3 3 0 1 1 0-6Z" />
      <path d="M12 3h2.5a3 3 0 1 1 0 6H12V3Z" />
      <circle cx="14.5" cy="12" r="3" />
      <path d="M9.5 9H12v6H9.5a3 3 0 1 1 0-6Z" />
      <path d="M9.5 15H12v3a3 3 0 1 1-2.5-3Z" />
    </svg>
  ),
  stripe: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="M15.2 9.4c-.6-.4-1.5-.7-2.6-.7-1.6 0-2.6.7-2.6 1.7 0 2.1 5 1.3 5 3.6 0 1.2-1 2-2.8 2-1.1 0-2.2-.3-2.9-.8" />
    </svg>
  ),
  wordpress: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <circle cx="12" cy="12" r="9.2" />
      <path d="M5.5 9l3.2 9.2 3-7.6 3 7.6L18 9" />
    </svg>
  ),
  shopify: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M6.5 7.5h11l1.2 13H5.3l1.2-13Z" />
      <path d="M9.2 7.5V6a2.8 2.8 0 0 1 5.6 0v1.5" strokeLinecap="round" />
      <path d="M10 13.5c0-1 .8-1.5 1.8-1.5 1 0 1.7.5 1.7 1.3 0 1.6-3.5 1.3-3.5 3 0 .9.8 1.5 1.9 1.5 1 0 1.8-.5 2-1.2" strokeLinecap="round" />
    </svg>
  ),
  netlify: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <polygon points="12,2.5 21.5,12 12,21.5 2.5,12" />
      <path d="M7.5 12h9M12 7.5v9" strokeLinecap="round" />
    </svg>
  ),
  playwright: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M4.5 6.5l7.5-2 7.5 2v5c0 4.8-3.4 8-7.5 9-4.1-1-7.5-4.2-7.5-9v-5Z" />
      <path d="M9 11h.01M15 11h.01M9.2 15c.8.8 1.8 1.2 2.8 1.2s2-.4 2.8-1.2" />
    </svg>
  ),
  html5: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3Z" />
      <path d="M16 7.5H8.5l.3 4h6.7l-.5 5-3 1-3-1-.2-2" />
    </svg>
  ),
  css3: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3Z" />
      <path d="M8.5 7.5h7l-.4 4h-5.8M15.1 11.5l-.4 4.8-2.7 1-2.7-1-.2-1.8" />
    </svg>
  ),
  javascript: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M10.5 10.5v5.2a1.8 1.8 0 0 1-3.2 1.1" />
      <path d="M17 11.3c-.4-.6-1.1-.9-1.9-.9-1.1 0-1.9.6-1.9 1.5 0 1 .7 1.3 1.9 1.6 1.2.4 2 .8 2 1.8 0 1-.9 1.7-2.1 1.7-1 0-1.8-.4-2.2-1.1" />
    </svg>
  ),
  sass: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M19.5 6.8c-.8-2.4-4.7-3.3-9-1.9-4.5 1.5-7.4 4.7-6.5 7.2.7 1.9 3.5 2.5 6.6 1.8" />
      <path d="M11 11.8c2.6 1.1 3.7 3 2.7 4.7-1 1.8-3.8 2.4-6.4 1.5-.8-.3-1.4-.7-1.7-1.2" />
      <path d="M14.3 14.2c1.9-.5 3.8-.2 4.7.8.9 1 .6 2.5-.7 3.2" />
    </svg>
  ),
  mysql: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <ellipse cx="12" cy="6.5" rx="7" ry="2.7" />
      <path d="M5 6.5v5c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7v-5" />
      <path d="M5 11.5v5.5c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7v-5.5" />
      <circle cx="15.5" cy="9.2" r="0.65" fill="currentColor" stroke="none" />
    </svg>
  ),
  linux: (cls) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M5 7l5 5-5 5M12 17h7" />
    </svg>
  ),
};

function resolveBrandKey(raw: string): string | null {
  const s = raw.toLowerCase();
  if (s.includes('html')) return 'html5';
  if (s.includes('css') && !s.includes('tailwind')) return 'css3';
  if (s.includes('javascript')) return 'javascript';
  if (s.includes('sass') || s.includes('scss')) return 'sass';
  if (s.includes('react native')) return 'react';
  if (s.includes('react')) return 'react';
  if (s.includes('next.js') || s.includes('nextjs')) return 'nextjs';
  if (s.includes('typescript')) return 'typescript';
  if (s.includes('tailwind')) return 'tailwind';
  if (s.includes('vite')) return 'vite';
  if (s.includes('vue')) return 'vue';
  if (s.includes('angular')) return 'angular';
  if (s.includes('node.js') || s.includes('nodejs')) return 'nodejs';
  if (s.includes('nestjs')) return 'nestjs';
  if (s.includes('express')) return 'express';
  if (s.includes('python')) return 'python';
  if (s.includes('django')) return 'django';
  if (s.includes('laravel')) return 'laravel';
  if (s.includes('php')) return 'php';
  if (s.includes('flutter')) return 'flutter';
  if (s.includes('kotlin')) return 'kotlin';
  if (s.includes('swift')) return 'swift';
  if (s.includes('android')) return 'android';
  if (s.includes('ios')) return 'ios';
  if (s.includes('mysql')) return 'mysql';
  if (s.includes('postgres') || s.includes('sqlite') || s.includes('sql')) return 'postgresql';
  if (s.includes('mongo')) return 'mongodb';
  if (s.includes('redis')) return 'redis';
  if (s.includes('firebase')) return 'firebase';
  if (s.includes('graphql')) return 'graphql';
  if (s.includes('aws')) return 'aws';
  if (s.includes('google cloud')) return 'gcp';
  if (s.includes('cloudflare')) return 'cloudflare';
  if (s.includes('docker')) return 'docker';
  if (s.includes('kubernetes')) return 'kubernetes';
  if (s.includes('figma')) return 'figma';
  if (s.includes('stripe') || s.includes('esewa') || s.includes('khalti') || s.includes('fonepay')) return 'stripe';
  if (s.includes('wordpress')) return 'wordpress';
  if (s.includes('shopify') || s.includes('woocommerce')) return 'shopify';
  if (s.includes('netlify')) return 'netlify';
  if (s.includes('playwright') || s.includes('cypress')) return 'playwright';
  if (s.includes('linux') || s.includes('ci/cd')) return 'linux';
  return null;
}

export function TechIcon({ name, className = 'h-4 w-4' }: TechIconProps) {
  const key = resolveBrandKey(name);
  if (key && BRAND_SVGS[key]) {
    return <>{BRAND_SVGS[key](className)}</>;
  }

  const lower = name.toLowerCase();
  if (lower.includes('seo') || lower.includes('schema') || lower.includes('search console')) {
    return <Search className={className} aria-hidden="true" />;
  }
  if (lower.includes('analytics') || lower.includes('tracking') || lower.includes('profit') || lower.includes('vitals')) {
    return <BarChart3 className={className} aria-hidden="true" />;
  }
  if (lower.includes('ai') || lower.includes('intelligence')) {
    return <BrainCircuit className={className} aria-hidden="true" />;
  }
  if (lower.includes('owasp') || lower.includes('oauth') || lower.includes('iam') || lower.includes('security')) {
    return <ShieldCheck className={className} aria-hidden="true" />;
  }
  if (lower.includes('tls') || lower.includes('ssl')) {
    return <Lock className={className} aria-hidden="true" />;
  }
  if (lower.includes('webhook') || lower.includes('rest') || lower.includes('api') || lower.includes('postman')) {
    return <Webhook className={className} aria-hidden="true" />;
  }
  if (lower.includes('nginx') || lower.includes('server') || lower.includes('dns') || lower.includes('azure')) {
    return <Server className={className} aria-hidden="true" />;
  }
  if (lower.includes('cloud') || lower.includes('hosting')) {
    return <Cloud className={className} aria-hidden="true" />;
  }
  if (lower.includes('booking') || lower.includes('scheduling')) {
    return <Calendar className={className} aria-hidden="true" />;
  }
  if (lower.includes('news') || lower.includes('editorial') || lower.includes('cms')) {
    return <Newspaper className={className} aria-hidden="true" />;
  }
  if (lower.includes('desktop') || lower.includes('monitor')) {
    return <Monitor className={className} aria-hidden="true" />;
  }
  if (lower.includes('mobile') || lower.includes('app')) {
    return <Smartphone className={className} aria-hidden="true" />;
  }
  if (lower.includes('database') || lower.includes('inventory') || lower.includes('financial')) {
    return <Database className={className} aria-hidden="true" />;
  }
  if (lower.includes('offline') || lower.includes('backup') || lower.includes('care')) {
    return <HardDrive className={className} aria-hidden="true" />;
  }
  if (lower.includes('edtech') || lower.includes('school') || lower.includes('cbt') || lower.includes('pdf')) {
    return <BookOpen className={className} aria-hidden="true" />;
  }
  if (lower.includes('commerce') || lower.includes('ordering') || lower.includes('payment')) {
    return <ShoppingBag className={className} aria-hidden="true" />;
  }
  if (lower.includes('credit')) {
    return <CreditCard className={className} aria-hidden="true" />;
  }
  if (lower.includes('accessibility') || lower.includes('wcag') || lower.includes('responsive') || lower.includes('ui')) {
    return <Layout className={className} aria-hidden="true" />;
  }
  if (lower.includes('saas') || lower.includes('multi-tenant') || lower.includes('design tokens')) {
    return <Layers className={className} aria-hidden="true" />;
  }
  if (lower.includes('framer') || lower.includes('motion')) {
    return <Sparkles className={className} aria-hidden="true" />;
  }
  if (lower.includes('ads') || lower.includes('hubspot') || lower.includes('a/b')) {
    return <Activity className={className} aria-hidden="true" />;
  }
  if (lower.includes('portal') || lower.includes('website') || lower.includes('web')) {
    return <Globe className={className} aria-hidden="true" />;
  }
  if (lower.includes('audit') || lower.includes('maintenance') || lower.includes('tool')) {
    return <Wrench className={className} aria-hidden="true" />;
  }
  if (lower.includes('cli') || lower.includes('shell')) {
    return <Terminal className={className} aria-hidden="true" />;
  }
  if (lower.includes('design') || lower.includes('compass')) {
    return <Compass className={className} aria-hidden="true" />;
  }

  return <Code2 className={className} aria-hidden="true" />;
}
