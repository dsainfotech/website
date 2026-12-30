import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { DOMAINS_FOR_SALE, DomainForSale } from '../../data';
import { SectionHeading } from '../common/SectionHeading';
import { LinkButton } from '../ui/Button';

function buildInquiryHref(domain: DomainForSale): string {
  const subject = `Domain Inquiry: ${domain.name}`;
  const message = `Hi, I'm interested in purchasing or learning more about ${domain.name} (${domain.priceLabel}). Please share availability and transfer details.`;
  return `/contact?subject=${encodeURIComponent(subject)}&message=${encodeURIComponent(message)}`;
}

export function DomainsForSaleSection() {
  return (
    <section
      id="domains-for-sale"
      className="border-b border-slate-200 bg-white py-14 sm:py-20 lg:py-24 dark:border-white/[0.08] dark:bg-[#080D1A]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            kicker="Domains for Sale"
            title="Curated domain names ready for your next brand."
            description="Sample demo domains shown below—contact us to check availability, negotiate pricing, or arrange a guided transfer with DNS setup included."
          />
          <p className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
            Demo listings · Direct inquiry
          </p>
        </div>

        <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/[0.08] dark:border-white/[0.08]">
          {DOMAINS_FOR_SALE.map((domain) => (
            <div
              key={domain.id}
              className="grid grid-cols-1 gap-4 py-6 sm:py-7 lg:grid-cols-12 lg:items-center lg:gap-8"
            >
              <div className="lg:col-span-4 min-w-0">
                <h3 className="font-mono text-base sm:text-lg font-semibold tracking-tight text-slate-950 dark:text-white truncate">
                  {domain.name}
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {domain.category}
                </p>
              </div>

              <div className="lg:col-span-4">
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {domain.summary}
                </p>
                <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                  {domain.tags.join(' · ')}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 lg:col-span-4 lg:justify-end">
                <div className="lg:text-right">
                  <span className="block font-display text-base font-semibold text-slate-950 dark:text-white tabular-nums">
                    {domain.priceLabel}
                  </span>
                  <span className="block text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    {domain.status}
                  </span>
                </div>
                <LinkButton
                  to={buildInquiryHref(domain)}
                  variant="secondary"
                  size="sm"
                  className="shrink-0"
                >
                  <span>Inquire</span>
                  <ArrowUpRight className="h-4 w-4" />
                </LinkButton>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Need help registering a new domain, renewing an existing one, or transferring DNS without downtime?
          </p>
          <LinkButton
            to={`/contact?subject=${encodeURIComponent('Domain Registration, Renewal & DNS Assistance')}`}
            size="sm"
            className="w-fit shrink-0"
          >
            <span>Contact Us About Domains</span>
            <ArrowRight className="h-4 w-4" />
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
