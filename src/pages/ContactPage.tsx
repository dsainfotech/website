import { Mail, MapPin, Phone, Globe } from 'lucide-react';
import { buildBreadcrumbSchema, SEO, SITE_URL } from '../components/common/SEO';
import { PageTransition } from '../components/animations/MotionPrimitives';
import { ContactForm } from '../components/forms/ContactForm';
import { SocialIcon } from '../components/common/SocialIcon';
import { LinkButton } from '../components/ui/Button';
import { COMPANY_INFO, SITE_CONFIG, getTelHref } from '../data';

export default function ContactPage() {
  return (
    <PageTransition>
      <SEO
        title="Contact Our Engineering Team"
        description={`Contact ${SITE_CONFIG.name} in ${SITE_CONFIG.shortLocation} to discuss custom software, web or mobile apps, cloud setup, or ongoing support for your business.`}
        canonicalPath={SITE_CONFIG.routes.contact}
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: `Contact ${COMPANY_INFO.name}`,
            url: `${SITE_URL}${SITE_CONFIG.routes.contact}`,
            mainEntity: { '@id': SITE_CONFIG.schemaIds.organization },
          },
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />

      <section className="py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#4169FF] dark:text-[#22D3EE]">
              Contact
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 dark:text-white leading-[1.1]">
              Start a conversation with our engineering team.
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Have a question, an existing product to extend, or a technical roadmap to review? Send us a message directly below.
            </p>
          </div>

          <div className="mt-10 sm:mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-white/10 dark:bg-[#0B1020]">
              <ContactForm />
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6 sm:gap-8">
              <div className="rounded-2xl border border-slate-200 bg-[#F7F9FC] p-6 sm:p-8 dark:border-white/10 dark:bg-[#0B1020]">
                <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                  Direct Contact
                </h2>
                <ul className="mt-6 space-y-5 text-sm text-slate-700 dark:text-slate-300">
                  <li className="flex items-start gap-3">
                    <Mail className="h-5 w-5 shrink-0 text-[#4169FF] dark:text-[#22D3EE]" />
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">Email</p>
                      <a href={`mailto:${COMPANY_INFO.email}`} className="hover:underline">
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-[#4169FF] dark:text-[#22D3EE]" />
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">Phone</p>
                      <a href={getTelHref(COMPANY_INFO.phone)} className="tabular-nums hover:underline">
                        {COMPANY_INFO.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 shrink-0 text-[#4169FF] dark:text-[#22D3EE]" />
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">Office</p>
                      <p>{COMPANY_INFO.address}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Globe className="h-5 w-5 shrink-0 text-[#4169FF] dark:text-[#22D3EE]" />
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">Coverage</p>
                      <p>{COMPANY_INFO.availability}</p>
                    </div>
                  </li>
                </ul>

                <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/10 flex flex-wrap gap-5 text-sm">
                  {COMPANY_INFO.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-slate-700 hover:text-[#4169FF] dark:text-slate-300 dark:hover:text-[#22D3EE] transition-colors"
                    >
                      <SocialIcon label={s.label} className="h-4 w-4 shrink-0" />
                      <span>{s.label}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-[#0B1020]">
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  Planning a full build?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Use our structured project quote form to share scope, budget range, and timeline so we can prepare faster.
                </p>
                <div className="mt-5">
                  <LinkButton to="/get-a-quote" variant="secondary" size="sm">
                    Open Project Quote Form
                  </LinkButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
