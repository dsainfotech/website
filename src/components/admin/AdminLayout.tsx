import { ReactNode, useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Briefcase,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  MessageSquareText,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Sun,
  X,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { toggleTheme } from '../../app/uiSlice';
import { useAuth } from '../../contexts/AuthContext';
import { BrandMark } from '../common/BrandMark';
import { SITE_CONFIG } from '../../data';

const NAV_ITEMS = [
  { label: 'Overview', to: '/admin', end: true, icon: LayoutDashboard },
  { label: 'Enquiries', to: '/admin/enquiries', end: false, icon: MessageSquareText },
  { label: 'Contacts', to: '/admin/contacts', end: false, icon: Mail },
  { label: 'Careers', to: '/admin/careers', end: false, icon: Briefcase },
  { label: 'Catalog', to: '/admin/catalog', end: false, icon: FolderKanban },
  { label: 'Settings', to: '/admin/settings', end: false, icon: Settings },
] as const;

const ROUTE_TITLES: Record<string, string> = {
  '/admin': 'Overview',
  '/admin/enquiries': 'Enquiries',
  '/admin/contacts': 'Contacts',
  '/admin/careers': 'Careers',
  '/admin/catalog': 'Catalog',
  '/admin/settings': 'Settings',
};

const SIDEBAR_STORAGE_KEY = 'dsa-infotech-admin-sidebar-collapsed';

interface AdminLayoutProps {
  children: ReactNode;
  actions?: ReactNode;
}

export function AdminLayout({ children, actions }: AdminLayoutProps) {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.ui.theme);
  const { user, signOutUser } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(collapsed));
    } catch {
      // ignore storage restrictions
    }
  }, [collapsed]);

  useEffect(() => {
    if (!sidebarOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSidebarOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sidebarOpen]);

  const pageTitle = ROUTE_TITLES[location.pathname] ?? 'Dashboard';

  const renderSidebar = (isCollapsed: boolean) => (
    <div className="flex h-full flex-col">
      <div
        className={`flex h-16 items-center border-b border-slate-200 dark:border-white/10 ${
          isCollapsed ? 'justify-center px-3' : 'justify-between px-5'
        }`}
      >
        <Link
          to="/admin"
          onClick={() => setSidebarOpen(false)}
          title={isCollapsed ? SITE_CONFIG.name : undefined}
          className="inline-flex items-center gap-2.5 font-display text-[16px] font-bold tracking-tight text-slate-950 dark:text-white whitespace-nowrap"
        >
          <BrandMark className="h-5 w-5 shrink-0" />
          {isCollapsed ? null : <span>{SITE_CONFIG.name}</span>}
        </Link>
        {isCollapsed ? null : (
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden dark:text-slate-400 dark:hover:bg-white/[0.06] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <nav aria-label="Dashboard navigation" className="flex-1 space-y-1 px-3 py-4">
        {isCollapsed ? null : (
          <p className="px-3 pb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            Workspace
          </p>
        )}
        {NAV_ITEMS.map(({ label, to, end, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            title={isCollapsed ? label : undefined}
            aria-label={isCollapsed ? label : undefined}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex min-h-[40px] items-center rounded-lg py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                isCollapsed ? 'justify-center px-0' : 'gap-3 px-3'
              } ${
                isActive
                  ? 'bg-[#EEF2FF] text-[#2948D6] dark:bg-[#4F79FF]/15 dark:text-[#67E8F9]'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-white'
              }`
            }
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            {isCollapsed ? null : <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className={`border-t border-slate-200 dark:border-white/10 ${isCollapsed ? 'p-3' : 'p-4'}`}>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!isCollapsed}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={`hidden w-full min-h-[38px] items-center rounded-lg py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 lg:flex dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-white cursor-pointer ${
              isCollapsed ? 'justify-center px-0' : 'gap-2.5 px-3'
            }`}
          >
            {isCollapsed ? (
              <PanelLeftOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <>
                <PanelLeftClose className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Collapse sidebar</span>
              </>
            )}
          </button>

          <Link
            to="/"
            title={isCollapsed ? 'View live website' : undefined}
            aria-label={isCollapsed ? 'View live website' : undefined}
            className={`flex min-h-[38px] items-center rounded-lg py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-white ${
              isCollapsed ? 'justify-center px-0' : 'gap-2.5 px-3'
            }`}
          >
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            {isCollapsed ? null : <span>View live website</span>}
          </Link>
        </div>

        <div
          className={`mt-3 flex items-center border-t border-slate-100 pt-3 dark:border-white/8 ${
            isCollapsed ? 'justify-center' : 'justify-between gap-2'
          }`}
        >
          {isCollapsed ? null : (
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                {user?.displayName || 'Administrator'}
              </p>
              <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                {user?.email}
              </p>
            </div>
          )}
          <button
            type="button"
            onClick={() => void signOutUser()}
            title="Sign out"
            aria-label="Sign out"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:border-white/12 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-slate-900 dark:bg-[#080D1A] dark:text-slate-100">
      {/* Desktop Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 hidden border-r border-slate-200 bg-white transition-[width] duration-200 ease-out lg:block dark:border-white/10 dark:bg-[#0B1020] ${
          collapsed ? 'w-[72px]' : 'w-[248px]'
        }`}
      >
        {renderSidebar(collapsed)}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            onClick={() => setSidebarOpen(false)}
            className="absolute inset-0 bg-slate-950/45 backdrop-blur-[2px]"
          />
          <aside className="relative z-10 h-full w-[264px] border-r border-slate-200 bg-white dark:border-white/10 dark:bg-[#0B1020]">
            {renderSidebar(false)}
          </aside>
        </div>
      ) : null}

      {/* Main Content Area */}
      <div
        className={`flex min-h-screen flex-col transition-[padding-left] duration-200 ease-out ${
          collapsed ? 'lg:pl-[72px]' : 'lg:pl-[248px]'
        }`}
      >
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white/90 px-4 sm:px-6 lg:px-8 backdrop-blur-lg dark:border-white/10 dark:bg-[#0B1020]/90">
          <div className="flex min-w-0 items-center gap-3">
            {/* Mobile Drawer Toggle */}
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation sidebar"
              aria-expanded={sidebarOpen}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 lg:hidden dark:border-white/12 dark:text-slate-200 dark:hover:bg-white/[0.06] cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>

            <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-sm">
              <Link
                to="/admin"
                className="hidden sm:inline text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white whitespace-nowrap"
              >
                Admin
              </Link>
              <span className="hidden sm:inline text-slate-300 dark:text-white/20">/</span>
              <span className="font-display font-semibold text-slate-950 dark:text-white truncate">
                {pageTitle}
              </span>
            </nav>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {actions}
            <button
              type="button"
              onClick={() => dispatch(toggleTheme())}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/12 dark:text-slate-200 dark:hover:bg-white/[0.06] cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="w-full">{children}</div>
        </main>
      </div>
    </div>
  );
}
