import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { setMegaMenuOpen, setMobileMenuOpen, toggleTheme } from '../../app/uiSlice';
import {
  COMPANY_INFO,
  SERVICE_CATEGORIES,
  SERVICES_DATA,
  SITE_CONFIG,
  SITE_METRICS,
} from '../../data';
import { BrandMark } from '../common/BrandMark';
import { LinkButton } from '../ui/Button';
import { EASE_SETTLE } from '../animations/MotionPrimitives';
import { getLucideIcon } from '../../utils/iconMap';

export function Header() {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const theme = useAppSelector((state) => state.ui.theme);
  const mobileMenuOpen = useAppSelector((state) => state.ui.mobileMenuOpen);
  const megaMenuOpen = useAppSelector((state) => state.ui.megaMenuOpen);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    dispatch(setMegaMenuOpen(false));
    dispatch(setMobileMenuOpen(false));
  }, [location.pathname, dispatch]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!megaMenuOpen && !mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dispatch(setMegaMenuOpen(false));
        dispatch(setMobileMenuOpen(false));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [megaMenuOpen, mobileMenuOpen, dispatch]);

  const isServicesActive = location.pathname.startsWith('/services');

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        scrolled || megaMenuOpen || mobileMenuOpen
          ? 'border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-white/10 dark:bg-[#080D1A]/88'
          : 'border-b border-transparent bg-transparent'
      }`}
      onMouseLeave={() => dispatch(setMegaMenuOpen(false))}
    >
      <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 font-display text-[17px] font-bold tracking-tight text-slate-950 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4169FF] rounded-md"
        >
          <BrandMark className="h-6 w-6 shrink-0" />
          <span>{COMPANY_INFO.name}</span>
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7 text-sm font-medium">
          <button
            type="button"
            aria-expanded={megaMenuOpen}
            aria-haspopup="true"
            onMouseEnter={() => dispatch(setMegaMenuOpen(true))}
            onClick={() => dispatch(setMegaMenuOpen(!megaMenuOpen))}
            className={`inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4169FF] rounded-md ${
              isServicesActive || megaMenuOpen
                ? 'text-[#2F54EB] dark:text-[#22D3EE]'
                : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            <span>Services</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-150 ${
                megaMenuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {SITE_CONFIG.headerNavLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative inline-flex min-h-[32px] items-center py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4169FF] rounded-md ${
                  isActive
                    ? 'text-[#2F54EB] dark:text-[#22D3EE] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-current'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Theme Toggle + Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => dispatch(toggleTheme())}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/12 dark:text-slate-200 dark:hover:bg-white/[0.08] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4169FF]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <LinkButton to="/get-a-quote" size="sm" className="hidden sm:inline-flex">
            Let&apos;s Talk
          </LinkButton>

          <button
            type="button"
            onClick={() => dispatch(setMobileMenuOpen(!mobileMenuOpen))}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden dark:border-white/12 dark:text-slate-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4169FF]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Services Mega Menu */}
      <AnimatePresence>
        {megaMenuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: EASE_SETTLE }}
            className="hidden lg:block border-t border-slate-200/80 bg-white shadow-xl shadow-slate-900/5 dark:border-white/10 dark:bg-[#0B1020] dark:shadow-black/40"
          >
            <div className="mx-auto max-w-[1280px] px-8 py-8">
              <div className="grid grid-cols-4 gap-8">
                {SERVICE_CATEGORIES.map((category) => {
                  const items = SERVICES_DATA.filter((s) => s.category === category);
                  return (
                    <div key={category} className="min-w-0">
                      <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-3">
                        {category}
                      </p>
                      <ul className="space-y-1">
                        {items.map((service) => {
                          const Icon = getLucideIcon(service.iconName);
                          return (
                            <li key={service.slug}>
                              <Link
                                to={`/services/${service.slug}`}
                                onClick={() => dispatch(setMegaMenuOpen(false))}
                                className="group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
                              >
                                <Icon className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400 group-hover:text-[#2F54EB] dark:group-hover:text-[#22D3EE]" />
                                <span className="truncate">{service.title}</span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
              </div>
              <div className="mt-7 flex items-center justify-between border-t border-slate-200 pt-5 dark:border-white/10">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Not sure which architecture or service fits your roadmap?
                </p>
                <div className="flex items-center gap-5">
                  <Link
                    to="/services"
                    className="text-sm font-medium text-slate-800 hover:text-[#4169FF] dark:text-slate-200 dark:hover:text-[#22D3EE]"
                  >
                    View all {SITE_METRICS.serviceCount} services
                  </Link>
                  <Link
                    to="/get-a-quote"
                    className="inline-flex min-h-[32px] items-center gap-1.5 text-sm font-medium text-[#2F54EB] underline underline-offset-2 dark:text-[#22D3EE]"
                  >
                    Start a project inquiry
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_SETTLE }}
            className="lg:hidden fixed inset-x-0 top-[68px] bottom-0 overflow-y-auto bg-white dark:bg-[#080D1A] border-t border-slate-200 dark:border-white/10 px-5 py-6"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              <Link
                to="/"
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-base font-medium text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/[0.06]"
              >
                Home
              </Link>
              <Link
                to="/services"
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-base font-medium text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/[0.06]"
              >
                All Services ({SITE_METRICS.serviceCount})
              </Link>
              {SITE_CONFIG.headerNavLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-base font-medium text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/[0.06]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/careers"
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-base font-medium text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/[0.06]"
              >
                Careers
              </Link>
            </nav>

            <div className="mt-6 border-t border-slate-200 dark:border-white/10 pt-6">
              <p className="px-3 text-xs font-semibold text-slate-600 dark:text-slate-400 mb-3">
                Popular Services
              </p>
              <div className="grid grid-cols-1 gap-1">
                {SERVICES_DATA.slice(0, SITE_CONFIG.limits.mobilePopularServices).map((s) => (
                  <Link
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    className="flex min-h-[40px] items-center rounded-lg px-3 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06]"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-200 dark:border-white/10 flex flex-col gap-3">
              <LinkButton to="/get-a-quote" size="lg" className="w-full">
                Let&apos;s Talk
              </LinkButton>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
