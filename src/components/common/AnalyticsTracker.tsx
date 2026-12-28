import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function AnalyticsTracker() {
  const { pathname, search, hash } = useLocation();
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    // Exclude internal admin dashboard routes from public analytics
    if (pathname.startsWith('/admin')) {
      return;
    }

    const timer = window.setTimeout(() => {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'page_view', {
          page_path: `${pathname}${search}${hash}`,
          page_location: window.location.href,
          page_title: document.title,
        });
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, [pathname, search, hash]);

  return null;
}
