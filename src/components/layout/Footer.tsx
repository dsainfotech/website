import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BrandMark } from '../common/BrandMark';
import { SocialIcon } from '../common/SocialIcon';
import {
  COMPANY_INFO,
  INDUSTRIES_DATA,
  SERVICES_DATA,
  SITE_CONFIG,
  SITE_METRICS,
  getTelHref,
} from '../../data';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-[#F7F9FC] dark:border-white/10 dark:bg-[#060A14]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white w-fit"
            >
              <BrandMark className="h-6 w-6" />
              <span>{COMPANY_INFO.name}</span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 max-w-sm">
              {COMPANY_INFO.description}
            </p>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 max-w-sm">
              {COMPANY_INFO.availability}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              {SITE_CONFIG.footerCompanyLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-slate-950 dark:hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">
              Services
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 text-sm text-slate-600 dark:text-slate-400">
              {SERVICES_DATA.slice(0, SITE_CONFIG.limits.footerServices).map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-slate-950 dark:hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services"
                  className="font-medium text-[#4169FF] dark:text-[#22D3EE] hover:underline"
                >
                  View all {SITE_METRICS.serviceCount} services
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Industries */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">
                Contact
              </h3>
              <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 mt-0.5 text-slate-400" />
                  <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-slate-950 dark:hover:text-white">
                    {COMPANY_INFO.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 mt-0.5 text-slate-400" />
                  <a href={getTelHref(COMPANY_INFO.phone)} className="tabular-nums hover:text-slate-950 dark:hover:text-white">
                    {COMPANY_INFO.phone}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-slate-400" />
                  <span>{COMPANY_INFO.address}</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
                Industries
              </h3>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {INDUSTRIES_DATA.slice(0, SITE_CONFIG.limits.footerIndustries).map((i) => i.name).join(' · ')}
                {' · '}
                <Link to="/industries" className="text-[#4169FF] dark:text-[#22D3EE] hover:underline whitespace-nowrap">
                  All {SITE_METRICS.industryCount}
                </Link>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-7 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© {year} {COMPANY_INFO.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            {COMPANY_INFO.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-white transition-colors"
              >
                <SocialIcon label={s.label} className="h-3.5 w-3.5 shrink-0" />
                <span>{s.label}</span>
              </a>
            ))}
            <Link to="/privacy-policy" className="hover:text-slate-950 dark:hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-slate-950 dark:hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
