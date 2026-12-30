import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const scrollToHash = () => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return true;
        }
        return false;
      };
      if (scrollToHash()) return;
      const timer = window.setTimeout(scrollToHash, 180);
      const timer2 = window.setTimeout(scrollToHash, 450);
      return () => {
        window.clearTimeout(timer);
        window.clearTimeout(timer2);
      };
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}
