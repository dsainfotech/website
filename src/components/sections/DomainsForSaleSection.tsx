import { ArrowRight, ArrowUpRight, Globe } from 'lucide-react';
import { DOMAINS_FOR_SALE, DomainForSale } from '../../data';
import { SectionHeading } from '../common/SectionHeading';
import { LinkButton } from '../ui/Button';

function buildInquiryHref(domain: DomainForSale): string {
  const subject = `Domain Inquiry: ${domain.name}`;
  const message = `Hi, I'm interested in purchasing or learning more about ${domain.name} (${domain.priceLabel}). Please share availability and transfer details.`;
  return `/contact?subject=${encodeURIComponent(subject)}&message=${encodeURIComponent(message)}`;
}

export function DomainsForSaleSection() {
  const isOdd = DOMAINS_FOR_SALE.length % 2 === 1;
  const lastRowStartDesktop = isOdd
    ? DOMAINS_FOR_SALE.length - 1
    : Math.max(0, DOMAINS_FOR_SALE.length - 2);

  return (
    <section
      id="domains-for-sale"
      className="border-b border-slate-200 bg-white py-12 sm:py-20 lg:py-24 dark:border-white/10 dark:bg-[#080D1A]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            kicker="Domains for Sale"
            title="Curated domain names ready for your next brand."
            description="Sample demo domains shown below—contact us to check availability, negotiate pricing, or arrange a guided transfer with DNS setup included."
          />
          <p className="shrink-0 text-xs text-slate-600 dark:text-slate-400">
            Demo listings · Direct inquiry
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-[#F7F9FC] dark:border-white/10 dark:bg-[#0B1020]">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {DOMAINS_FOR_SALE.map((domain, idx) => {
              const isLastMobile = idx === DOMAINS_FOR_SALE.length - 1;
              const isLastRowDesktop = idx >= lastRowStartDesktop;
              const isLeftCol = idx % 2 === 0;
              const spanFullOdd = isOdd && isLastMobile;

              return (
                <div
                  key={domain.id}
                  className={`flex flex-col justify-between gap-5 p-5 sm:p-6 border-slate-200 dark:border-white/10 ${
                    isLastMobile ? '' : 'border-b'
                  } ${isLastRowDesktop ? 'md:border-b-0' : 'md:border-b'} ${
                    isLeftCol && !spanFullOdd ? 'md:border-r' : ''
                  } ${spanFullOdd ? 'md:col-span-2' : ''}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[#2948D6] dark:border-white/12 dark:bg-white/[0.04] dark:text-[#67E8F9]">
                          <Globe className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-mono text-base sm:text-lg font-semibold tracking-tight text-slate-950 dark:text-white truncate">
                            {domain.name}
                          </h3>
                          <p className="text-xs text-slate-600 dark:text-slate-400">
                            {domain.category}
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 text-right">
                        <span className="block font-display text-sm font-semibold text-slate-950 dark:text-white tabular-nums">
                          {domain.priceLabel}
                        </span>
                        <span className="block text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                          {domain.status}
                        </span>
                      </span>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {domain.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4 dark:border-white/10">
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {domain.tags.join(' · ')}
                    </p>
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
              );
            })}
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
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
