import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './app/store';
import { ThemeProvider } from './components/common/ThemeProvider';
import { AuthProvider } from './contexts/AuthContext';
import { ScrollToTop } from './components/common/ScrollToTop';
import { AnalyticsTracker } from './components/common/AnalyticsTracker';
import { AppRoutes } from './routes/AppRoutes';

export default function App() {
  useEffect(() => {
    const hasModelContext =
      typeof window !== 'undefined' &&
      ('modelContext' in document || 'modelContext' in navigator);
    if (!hasModelContext) return;

    const load = () => {
      import('./utils/webmcp')
        .then((m) => m.registerWebMcpTools())
        .catch(() => {
          // Graceful no-op if browser declines or chunk fails
        });
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout?: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(load, { timeout: 2000 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = win.setTimeout(load, 500);
    return () => win.clearTimeout(timer);
  }, []);

  return (
    <Provider store={store}>
      <MotionConfig reducedMotion="user">
        <ThemeProvider>
          <AuthProvider>
            <BrowserRouter>
              <ScrollToTop />
              <AnalyticsTracker />
              <AppRoutes />
            </BrowserRouter>
          </AuthProvider>
        </ThemeProvider>
      </MotionConfig>
    </Provider>
  );
}
