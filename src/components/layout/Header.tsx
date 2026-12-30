import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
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

  const closeMobileMenu = () => dispatch(setMobileMenuOpen(false));

  return (
    <>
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
          className="inline-flex items-center gap-2.5 font-display text-[17px] font-bold tracking-tight text-slate-950 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F79FF] rounded-md"
        >
          <BrandMark className="h-6 w-6 shrink-0" />
          <span>{COMPANY_INFO.name}</span>
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7 text-sm font-medium">
          <button
            type="button"
            aria-expanded={megaMenuOpen}
            aria-controls="services-mega-menu"
            aria-haspopup="true"
            onMouseEnter={() => dispatch(setMegaMenuOpen(true))}
            onClick={() => dispatch(setMegaMenuOpen(!megaMenuOpen))}
            className={`inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F79FF] rounded-md ${
              isServicesActive || megaMenuOpen
                ? 'text-[#2948D6] dark:text-[#67E8F9]'
                : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            <span>Services</span>
            <ChevronDown
              aria-hidden="true"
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
                `relative inline-flex min-h-[32px] items-center py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F79FF] rounded-md ${
                  isActive
                    ? 'text-[#2948D6] dark:text-[#67E8F9] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-current'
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
            className="flex h-9 w-9 items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F79FF]"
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
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden dark:border-white/12 dark:text-slate-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F79FF]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Services Mega Menu */}
      <AnimatePresence>
        {megaMenuOpen ? (
          <motion.div
            id="services-mega-menu"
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
                                className="group flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm text-slate-700 transition-colors hover:bg-slate-100/80 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
                              >
                                <Icon aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-colors group-hover:text-[#2948D6] dark:text-slate-400 dark:group-hover:text-[#67E8F9]" />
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
                    className="text-sm font-medium text-slate-800 hover:text-[#2948D6] dark:text-slate-200 dark:hover:text-[#67E8F9]"
                  >
                    View all {SITE_METRICS.serviceCount} services
                  </Link>
                  <Link
                    to="/get-a-quote"
                    className="inline-flex min-h-[32px] items-center gap-1.5 text-sm font-medium text-[#2948D6] underline underline-offset-2 dark:text-[#67E8F9]"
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

    </header>

      {/* Full-Screen Mobile Navigation Overlay (portaled to body so header backdrop-blur never traps fixed positioning) */}
      {typeof document !== 'undefined'
        ? createPortal(
            <AnimatePresence>
              {mobileMenuOpen ? (
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label="Mobile navigation menu"
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.2, ease: EASE_SETTLE }}
                  className="lg:hidden fixed inset-0 z-[70] flex flex-col bg-white dark:bg-[#080D1A]"
                >
                  {/* Top Bar with Brand & Close Button */}
                  <div className="flex h-[68px] shrink-0 items-center justify-between gap-4 border-b border-slate-200 px-5 sm:px-8 dark:border-white/10">
                    <Link
                      to="/"
                      onClick={closeMobileMenu}
                      className="inline-flex items-center gap-2.5 font-display text-[17px] font-bold tracking-tight text-slate-950 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F79FF] rounded-md"
                    >
                      <BrandMark className="h-6 w-6 shrink-0" />
                      <span>{COMPANY_INFO.name}</span>
                    </Link>

                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => dispatch(toggleTheme())}
                        aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/12 dark:text-slate-200 dark:hover:bg-white/[0.08] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F79FF]"
                      >
                        {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                      </button>

                      <button
                        type="button"
                        onClick={closeMobileMenu}
                        aria-label="Close navigation menu"
                        autoFocus
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-900 transition-colors hover:bg-slate-100 dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:hover:bg-white/[0.12] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F79FF]"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  {/* Scrollable Navigation Links */}
                  <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-8">
                    <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                      <NavLink
                        to="/"
                        end
                        onClick={closeMobileMenu}
                        className={({ isActive }) =>
                          `flex min-h-[48px] items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                            isActive
                              ? 'bg-[#EEF2FF] text-[#2948D6] dark:bg-white/[0.08] dark:text-[#67E8F9]'
                              : 'text-slate-900 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/[0.06]'
                          }`
                        }
                      >
                        <span>Home</span>
                      </NavLink>
                      <NavLink
                        to="/services"
                        onClick={closeMobileMenu}
                        className={({ isActive }) =>
                          `flex min-h-[48px] items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                            isActive
                              ? 'bg-[#EEF2FF] text-[#2948D6] dark:bg-white/[0.08] dark:text-[#67E8F9]'
                              : 'text-slate-900 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/[0.06]'
                          }`
                        }
                      >
                        <span>All Services</span>
                        <span className="text-xs font-medium text-slate-600 dark:text-slate-400 tabular-nums">
                          {SITE_METRICS.serviceCount}
                        </span>
                      </NavLink>
                      {SITE_CONFIG.headerNavLinks.map((link) => (
                        <NavLink
                          key={link.to}
                          to={link.to}
                          onClick={closeMobileMenu}
                          className={({ isActive }) =>
                            `flex min-h-[48px] items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                              isActive
                                ? 'bg-[#EEF2FF] text-[#2948D6] dark:bg-white/[0.08] dark:text-[#67E8F9]'
                                : 'text-slate-900 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/[0.06]'
                            }`
                          }
                        >
                          <span>{link.label}</span>
                        </NavLink>
                      ))}
                      <NavLink
                        to="/careers"
                        onClick={closeMobileMenu}
                        className={({ isActive }) =>
                          `flex min-h-[48px] items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                            isActive
                              ? 'bg-[#EEF2FF] text-[#2948D6] dark:bg-white/[0.08] dark:text-[#67E8F9]'
                              : 'text-slate-900 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/[0.06]'
                          }`
                        }
                      >
                        <span>Careers</span>
                      </NavLink>
                    </nav>

                    <div className="mt-6 border-t border-slate-200 pt-6 dark:border-white/10">
                      <p className="px-3 text-xs font-semibold text-slate-600 dark:text-slate-400 mb-3">
                        Popular Services
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                        {SERVICES_DATA.slice(0, SITE_CONFIG.limits.mobilePopularServices).map((s) => (
                          <Link
                            key={s.slug}
                            to={`/services/${s.slug}`}
                            onClick={closeMobileMenu}
                            className="flex min-h-[42px] items-center rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white transition-colors"
                          >
                            {s.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Sticky Bottom CTA */}
                  <div className="shrink-0 border-t border-slate-200 bg-white px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-8 dark:border-white/10 dark:bg-[#080D1A]">
                    <div onClick={closeMobileMenu}>
                      <LinkButton to="/get-a-quote" size="lg" className="w-full">
                        <span>Let&apos;s Talk</span>
                        <ArrowRight className="h-4 w-4" />
                      </LinkButton>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body
          )
        : null}
    </>
  );
}
