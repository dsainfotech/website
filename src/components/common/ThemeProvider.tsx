import { useEffect } from 'react';
import { useAppSelector } from '../../app/hooks';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useAppSelector((state) => state.ui.theme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('dsa-infotech-theme', theme);
    } catch {
      // ignore storage restrictions
    }
  }, [theme]);

  return <>{children}</>;
}
