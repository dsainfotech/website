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
