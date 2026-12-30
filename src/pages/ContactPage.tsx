import { Mail, MapPin, Phone } from 'lucide-react';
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

      <section className="py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.06em] uppercase text-[#2948D6] dark:text-[#67E8F9]">
              Contact
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.15rem,4vw,3.5rem)] font-semibold tracking-[-0.03em] text-slate-950 dark:text-white leading-[1.08] text-balance">
              Start a conversation with our engineering team.
            </h1>
            <p className="mt-5 text-base sm:text-[17px] leading-[1.68] text-slate-600 dark:text-slate-300">
              Have a question, an existing product to extend, or a technical roadmap to review? Send us a message directly below.
            </p>
          </div>

          <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-12 border-t border-slate-200 pt-10 lg:grid-cols-12 lg:gap-16 dark:border-white/[0.08]">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <div className="lg:col-span-5 flex flex-col gap-10 border-t border-slate-200 pt-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12 dark:border-white/[0.08]">
              <div>
                <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-slate-950 dark:text-white">
                  Direct Contact
                </h2>
                <ul className="mt-6 space-y-5 text-sm text-slate-700 dark:text-slate-300">
                  <li className="flex items-start gap-3">
                    <Mail className="h-4 w-4 mt-1 shrink-0 text-[#2948D6] dark:text-[#67E8F9]" />
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Email</p>
                      <a href={`mailto:${COMPANY_INFO.email}`} className="mt-0.5 inline-block text-slate-950 hover:text-[#2948D6] dark:text-white dark:hover:text-[#67E8F9]">
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="h-4 w-4 mt-1 shrink-0 text-[#2948D6] dark:text-[#67E8F9]" />
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Phone</p>
                      <a href={getTelHref(COMPANY_INFO.phone)} className="mt-0.5 inline-block tabular-nums text-slate-950 hover:text-[#2948D6] dark:text-white dark:hover:text-[#67E8F9]">
                        {COMPANY_INFO.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 mt-1 shrink-0 text-[#2948D6] dark:text-[#67E8F9]" />
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Office</p>
                      <p className="mt-0.5 text-slate-950 dark:text-white">{COMPANY_INFO.address}</p>
                    </div>
                  </li>
                </ul>

                <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/[0.08] flex flex-wrap gap-5 text-sm">
                  {COMPANY_INFO.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-slate-700 hover:text-[#2948D6] dark:text-slate-300 dark:hover:text-[#67E8F9] transition-colors"
                    >
                      <SocialIcon label={s.label} className="h-4 w-4 shrink-0" />
                      <span>{s.label}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-200 pt-8 dark:border-white/[0.08]">
                <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-slate-950 dark:text-white">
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
