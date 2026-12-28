import { Component, ErrorInfo, lazy, ReactNode, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import HomePage from '../pages/HomePage';
import { SITE_CONFIG } from '../data';

const AboutPage = lazy(() => import('../pages/AboutPage'));
const ServicesPage = lazy(() => import('../pages/ServicesPage'));
const ServiceDetailsPage = lazy(() => import('../pages/ServiceDetailsPage'));
const SolutionsPage = lazy(() => import('../pages/SolutionsPage'));
const IndustriesPage = lazy(() => import('../pages/IndustriesPage'));
const PortfolioPage = lazy(() => import('../pages/PortfolioPage'));
const PortfolioDetailsPage = lazy(() => import('../pages/PortfolioDetailsPage'));
const ContactPage = lazy(() => import('../pages/ContactPage'));
const CareersPage = lazy(() => import('../pages/CareersPage'));
const GetQuotePage = lazy(() => import('../pages/GetQuotePage'));
const LegalPage = lazy(() => import('../pages/LegalPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));
const AdminAuthGate = lazy(() =>
  import('../components/admin/AdminAuthGate').then((m) => ({ default: m.AdminAuthGate }))
);
const AdminOverviewPage = lazy(() => import('../pages/admin/AdminOverviewPage'));
const AdminEnquiriesPage = lazy(() => import('../pages/admin/AdminEnquiriesPage'));
const AdminContactsPage = lazy(() => import('../pages/admin/AdminContactsPage'));
const AdminCareersPage = lazy(() => import('../pages/admin/AdminCareersPage'));
const AdminCatalogPage = lazy(() => import('../pages/admin/AdminCatalogPage'));
const AdminSettingsPage = lazy(() => import('../pages/admin/AdminSettingsPage'));

function RouteLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div
        role="status"
        className="h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-[#4169FF] dark:border-white/15 dark:border-t-[#22D3EE]"
        aria-label="Loading page"
      />
    </div>
  );
}

interface BoundaryState {
  hasError: boolean;
}

class RouteErrorBoundary extends Component<{ children: ReactNode }, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Handled gracefully with reload recovery UI
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Unable to load this page
          </h1>
          <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
            A page module failed to load. Refresh to pull the latest version.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-lg bg-[#4169FF] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#3358E6] cursor-pointer"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export function AppRoutes() {
  const { routes } = SITE_CONFIG;
  return (
    <RouteErrorBoundary>
      <Suspense fallback={<RouteLoader />}>
        <Routes>
          {/* Standalone Admin Dashboard Routes */}
          <Route
            path="/admin"
            element={
              <AdminAuthGate>
                <AdminOverviewPage />
              </AdminAuthGate>
            }
          />
          <Route
            path="/admin/enquiries"
            element={
              <AdminAuthGate>
                <AdminEnquiriesPage />
              </AdminAuthGate>
            }
          />
          <Route
            path="/admin/contacts"
            element={
              <AdminAuthGate>
                <AdminContactsPage />
              </AdminAuthGate>
            }
          />
          <Route
            path="/admin/careers"
            element={
              <AdminAuthGate>
                <AdminCareersPage />
              </AdminAuthGate>
            }
          />
          <Route
            path="/admin/catalog"
            element={
              <AdminAuthGate>
                <AdminCatalogPage />
              </AdminAuthGate>
            }
          />
          <Route
            path="/admin/settings"
            element={
              <AdminAuthGate>
                <AdminSettingsPage />
              </AdminAuthGate>
            }
          />

          {/* Public Website Routes */}
          <Route
            path="*"
            element={
              <MainLayout>
                <Routes>
                  <Route path={routes.home} element={<HomePage />} />
                  <Route path={routes.about} element={<AboutPage />} />
                  <Route path={routes.services} element={<ServicesPage />} />
                  <Route path={`${routes.services}/:slug`} element={<ServiceDetailsPage />} />
                  <Route path={routes.solutions} element={<SolutionsPage />} />
                  <Route path={routes.industries} element={<IndustriesPage />} />
                  <Route path={routes.portfolio} element={<PortfolioPage />} />
                  <Route path={`${routes.portfolio}/:slug`} element={<PortfolioDetailsPage />} />
                  <Route path={routes.contact} element={<ContactPage />} />
                  <Route path={routes.careers} element={<CareersPage />} />
                  <Route path={routes.quote} element={<GetQuotePage />} />
                  <Route path={routes.privacy} element={<LegalPage type="privacy" />} />
                  <Route path={routes.terms} element={<LegalPage type="terms" />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </MainLayout>
            }
          />
        </Routes>
      </Suspense>
    </RouteErrorBoundary>
  );
}
