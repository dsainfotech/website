import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { buildBreadcrumbSchema, SEO, SITE_URL } from '../components/common/SEO';
import { PageTransition } from '../components/animations/MotionPrimitives';
import { COMPANY_INFO, SITE_CONFIG, getTelHref } from '../data';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

interface LegalSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'overview',
    heading: '1. Overview & Scope',
    paragraphs: [
      `This Privacy Policy explains how ${COMPANY_INFO.legalName} ("${COMPANY_INFO.name}", "we", "us", or "our"), headquartered in ${COMPANY_INFO.address}, collects, uses, stores, and protects information when you visit our website, submit a project inquiry, request a quote, apply for a role, or communicate with our team.`,
      'By using this website or submitting your details through our forms, you acknowledge the practices described in this policy. This policy applies solely to information collected through our website and direct digital inquiries; client software platforms built by us are governed by their own respective agreements and privacy policies.',
    ],
  },
  {
    id: 'information-we-collect',
    heading: '2. Information We Collect',
    paragraphs: [
      'We collect only the information reasonably necessary to respond to your requests, evaluate potential work or employment, and keep the website functioning reliably:',
    ],
    bullets: [
      'Contact & quote inquiries: Full name, email address, phone number (optional), company name, service interest, budget range, target timeline, preferred contact method, and project description.',
      'Careers & job applications: Full name, email address, phone number (optional), role of interest, portfolio/GitHub/LinkedIn URLs, and any work background or cover notes you choose to share.',
      'Technical & diagnostic data: Standard server and browser information such as IP address, browser type, operating system, referring page, and timestamps collected automatically by hosting infrastructure for security and uptime.',
      'Local interface preferences: Display settings such as your selected light or dark theme stored directly in your browser.',
    ],
  },
  {
    id: 'how-we-use-data',
    heading: '3. How We Use Information',
    paragraphs: ['We use the information you provide for clear, legitimate business purposes:'],
    bullets: [
      'Reviewing project inquiries, answering technical questions, and preparing written proposals or estimates.',
      'Scheduling discovery calls, consultations, or follow-up correspondence using your preferred channel.',
      'Evaluating candidates fairly during our recruiting and hiring process and providing application updates.',
      'Maintaining website security, preventing spam or abusive submissions, and troubleshooting performance issues.',
      'Complying with applicable legal, accounting, or regulatory obligations.',
    ],
  },
  {
    id: 'legal-basis',
    heading: '4. Legal Basis & Consent',
    paragraphs: [
      'Where required by applicable data protection laws (including Nepal’s Privacy Act, 2075 and international regulations such as GDPR for visitors from the EEA or UK), we process personal information based on one or more of the following grounds: your consent when submitting a form, taking steps at your request prior to entering a contract, fulfilling legal obligations, or our legitimate interest in operating a secure, responsive business website.',
    ],
  },
  {
    id: 'cookies-storage',
    heading: '5. Cookies & Browser Storage',
    paragraphs: [
      'Our website uses minimal browser storage to preserve practical preferences such as your light or dark theme selection (localStorage). We do not use intrusive cross-site advertising cookies or sell browsing profiles to ad networks.',
      'If optional privacy-focused analytics or performance tools are enabled in the future to measure aggregate page traffic, we will update this section accordingly. You can clear or block cookies and local storage at any time through your browser settings.',
    ],
  },
  {
    id: 'sharing-third-parties',
    heading: '6. Sharing & Third-Party Service Providers',
    paragraphs: [
      'We do not sell, rent, or trade your personal information to third parties. We share limited data only with trusted service providers who help us operate our website and communications, bound by appropriate confidentiality obligations:',
    ],
    bullets: [
      'Cloud hosting, content delivery, and security infrastructure providers (to serve pages reliably and block malicious traffic).',
      'Email and communication platforms (to receive and reply to your inquiries or job applications).',
      'Professional advisors or legal authorities when strictly required to comply with law, enforce our rights, or protect safety.',
    ],
  },
  {
    id: 'external-links',
    heading: '7. External Links & Portfolio Sites',
    paragraphs: [
      'Our portfolio and footer include links to live client websites, social profiles, and third-party platforms. We are not responsible for the privacy practices, security, or content of external websites once you leave our domain. We encourage you to review the privacy policy of any external site you visit.',
    ],
  },
  {
    id: 'international-transfers',
    heading: '8. International Data Transfers',
    paragraphs: [
      `Because ${COMPANY_INFO.name} serves clients in Nepal and internationally and relies on globally distributed cloud infrastructure, information submitted through this website may be processed outside your country of residence. We take reasonable measures to select reputable infrastructure providers with strong encryption and security controls.`,
    ],
  },
  {
    id: 'security-retention',
    heading: '9. Data Security & Retention',
    paragraphs: [
      'We apply reasonable administrative, technical, and organizational safeguards—including HTTPS/TLS encryption in transit, least-privilege access, and routine security updates—to protect submitted information against unauthorized access, loss, or misuse. No online transmission can be guaranteed completely immune to risk, so please avoid sending passwords, payment card details, or sensitive identity documents through general contact forms.',
      'We retain inquiry and project correspondence only for as long as needed to fulfill the request, maintain active client records, or satisfy statutory retention rules. Unselected job applications are retained for up to 12 months unless you ask us to delete them sooner or consent to future consideration.',
    ],
  },
  {
    id: 'your-rights',
    heading: '10. Your Privacy Rights',
    paragraphs: [
      'Depending on your location, you may have the right to:',
    ],
    bullets: [
      'Request access to the personal information we hold about you.',
      'Ask us to correct inaccurate or incomplete details.',
      'Request deletion of your personal data where there is no overriding legal obligation to keep it.',
      'Withdraw consent or object to certain types of processing.',
    ],
  },
  {
    id: 'children-updates',
    heading: '11. Children’s Privacy & Policy Updates',
    paragraphs: [
      'Our website and commercial software services are intended for businesses, professionals, and adult applicants—not directed at children under 16. If you believe a minor has submitted personal details through our site, please contact us and we will promptly remove them.',
      'We may update this Privacy Policy from time to time to reflect changes in our services, tooling, or legal obligations. Any revisions will appear on this page with an updated effective date.',
    ],
  },
];

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'acceptance',
    heading: '1. Acceptance of Terms',
    paragraphs: [
      `These Terms & Conditions ("Terms") govern your access to and use of the website operated by ${COMPANY_INFO.legalName} ("${COMPANY_INFO.name}", "we", "us", or "our"). By browsing this website or submitting an inquiry, quote request, or job application, you agree to be bound by these Terms.`,
      'If you are accessing this website on behalf of a company or organization, you confirm that you have authority to accept these Terms on its behalf. If you do not agree, please discontinue use of the website.',
    ],
  },
  {
    id: 'services-overview',
    heading: '2. Informational Content & Services Overview',
    paragraphs: [
      'Descriptions of services, technical stacks, delivery timelines, case studies, and career listings on this website are provided for general informational purposes. They do not constitute a binding offer, fixed quote, or guarantee of specific commercial outcomes unless explicitly confirmed in a signed written agreement.',
      'Submitting a contact form, quote request, or job application does not create a client-agency relationship, confidentiality obligation beyond our Privacy Policy, or offer of employment.',
    ],
  },
  {
    id: 'project-engagements',
    heading: '3. Proposals, Estimates & Engagements',
    paragraphs: [
      'All client software development, design, consulting, hosting, SEO, and maintenance engagements are governed strictly by a mutually executed Master Services Agreement (MSA), Statement of Work (SOW), or written service contract.',
      'Where there is any conflict between information published on this website and a signed agreement, the signed agreement takes precedence. Scope adjustments requested after project kickoff may affect timelines and fees and will be documented through written change requests.',
    ],
  },
  {
    id: 'client-responsibilities',
    heading: '4. Client Responsibilities',
    paragraphs: [
      'Timely delivery depends on collaborative communication. For active engagements, clients generally remain responsible for:',
    ],
    bullets: [
      'Providing accurate project requirements, brand assets, copy, legal notices, and necessary account access on schedule.',
      'Ensuring they hold proper licenses and rights to any text, images, datasets, logos, or third-party materials supplied to us.',
      'Reviewing staging builds and providing consolidated feedback within agreed milestone windows.',
    ],
  },
  {
    id: 'intellectual-property',
    heading: '5. Intellectual Property & Code Ownership',
    paragraphs: [
      `All original website design, branding, copy, graphics, and source code owned by ${COMPANY_INFO.name} on this site are protected by copyright and intellectual property laws. You may view and share links for non-commercial reference, but you may not copy, scrape, redistribute, or reuse site content without prior written permission.`,
      'For custom client projects, unless otherwise specified in the applicable SOW, full ownership of bespoke deliverables and custom source code transfers to the client upon receipt of all agreed payments. Pre-existing libraries, open-source frameworks, and reusable developer utilities remain subject to their respective licenses. With the client’s permission (and unless restricted by an NDA), we may display the project name, link, and general scope in our portfolio.',
    ],
  },
  {
    id: 'fees-payments',
    heading: '6. Fees, Invoicing & Third-Party Costs',
    paragraphs: [
      'Project pricing, payment milestones, accepted currencies (such as NPR, USD, or others agreed in writing), invoicing schedules, and applicable taxes are detailed inside each signed proposal or SOW.',
      'Unless explicitly included in our written quote, recurring third-party expenses—including domain registrations, cloud hosting, app-store developer accounts, SMS/email gateways, paid APIs, fonts, and stock assets—are billed directly to or reimbursed by the client.',
    ],
  },
  {
    id: 'confidentiality',
    heading: '7. Confidentiality',
    paragraphs: [
      'We treat non-public business details, technical architectures, and product ideas shared during formal discovery and active projects with reasonable care and confidentiality. For sensitive enterprise initiatives, we are happy to execute a mutual Non-Disclosure Agreement (NDA) before detailed specifications or credentials are exchanged.',
    ],
  },
  {
    id: 'acceptable-use',
    heading: '8. Acceptable Use of This Website',
    paragraphs: ['When visiting or interacting with our website, you agree not to:'],
    bullets: [
      'Attempt to gain unauthorized access to servers, APIs, source repositories, or administrative tools.',
      'Submit spam, deceptive inquiries, malicious payloads, automated scraping traffic, or unlawful content.',
      'Impersonate any individual, company, or representative in forms or communications.',
      'Interfere with the availability, performance, or security of the website or connected services.',
    ],
  },
  {
    id: 'third-party-services',
    heading: '9. Third-Party Links & Integrations',
    paragraphs: [
      'This website links to live client applications, open-source tools, and external platforms. Client builds may also integrate third-party APIs (such as payment gateways, mapping tools, cloud storage, or analytics). We do not control the uptime, pricing changes, or terms of independent third-party providers and are not liable for outages or policy changes originating from those services.',
    ],
  },
  {
    id: 'warranties-disclaimer',
    heading: '10. Warranties & Disclaimer',
    paragraphs: [
      'This website and its content are provided on an "as is" and "as available" basis without warranties of any kind, whether express or implied, including implied warranties of merchantability, fitness for a particular purpose, or uninterrupted availability.',
      'Post-launch bug-fix windows, uptime targets, or SLA commitments for custom client software apply solely to the extent expressly stated in the signed SOW or maintenance retainer agreement.',
    ],
  },
  {
    id: 'liability-indemnification',
    heading: '11. Limitation of Liability & Indemnification',
    paragraphs: [
      `To the maximum extent permitted by applicable law, ${COMPANY_INFO.legalName} and its team shall not be liable for any indirect, incidental, consequential, special, or punitive damages—including loss of profits, revenue, data, or business goodwill—arising from your use of or inability to use this website.`,
      'You agree to indemnify and hold us harmless from claims, damages, or expenses resulting from your unlawful use of this website, violation of these Terms, or infringement of third-party rights in materials you submit to us.',
    ],
  },
  {
    id: 'termination-governing-law',
    heading: '12. Termination, Governing Law & Changes',
    paragraphs: [
      'We reserve the right to restrict access to this website or decline inquiries that violate these Terms. Specific termination rights and handoff terms for active client engagements are set forth in the governing MSA or SOW.',
      `Unless a signed client agreement specifies otherwise, these Terms are governed by the ${SITE_CONFIG.legal.governingLaw}, and any disputes arising out of or relating to this website shall be subject to the ${SITE_CONFIG.legal.jurisdiction}. Before formal action, both parties agree to attempt good-faith resolution.`,
      'We may update these Terms periodically by posting the revised version here with a new effective date. Continued use of the website after updates take effect constitutes acceptance of the revised Terms.',
    ],
  },
];

export default function LegalPage({ type }: LegalPageProps) {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';
  const path = isPrivacy ? '/privacy-policy' : '/terms-and-conditions';
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;
  const altPath = isPrivacy ? '/terms-and-conditions' : '/privacy-policy';
  const altLabel = isPrivacy ? 'Terms & Conditions' : 'Privacy Policy';

  return (
    <PageTransition>
      <SEO
        title={title}
        description={
          isPrivacy
            ? `Read how ${SITE_CONFIG.name} collects, uses, retains, and protects personal data submitted through inquiries, job applications, and site visits.`
            : `Review ${SITE_CONFIG.name} Terms & Conditions covering website use, software engagements, IP ownership, fees, confidentiality, and ${SITE_CONFIG.country} law.`
        }
        canonicalPath={path}
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: title,
            url: `${SITE_URL}${path}`,
          },
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: title, path },
          ]),
        ]}
      />

      <section className="border-b border-slate-200 py-14 sm:py-20 lg:py-24 dark:border-white/[0.08]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.06em] uppercase text-[#2948D6] dark:text-[#67E8F9]">
              Legal
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.15rem,4vw,3.5rem)] font-semibold tracking-[-0.03em] text-slate-950 dark:text-white leading-[1.08]">
              {title}
            </h1>
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
              Effective date: {SITE_CONFIG.legal.effectiveDate} · {COMPANY_INFO.legalName} ({COMPANY_INFO.address})
            </p>
          </div>

          <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-12 border-t border-slate-200 pt-10 lg:grid-cols-12 lg:gap-16 dark:border-white/[0.08]">
            {/* Sidebar Table of Contents */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <p className="text-xs font-medium tracking-[0.04em] uppercase text-slate-500 dark:text-slate-400">
                  On this page
                </p>
                <nav aria-label={`${title} sections`} className="mt-4 space-y-2.5 text-sm">
                  {sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="block text-slate-600 transition-colors hover:text-[#2948D6] dark:text-slate-400 dark:hover:text-[#67E8F9]"
                    >
                      {section.heading}
                    </a>
                  ))}
                  <a
                    href="#legal-contact"
                    className="block text-slate-600 transition-colors hover:text-[#2948D6] dark:text-slate-400 dark:hover:text-[#67E8F9]"
                  >
                    {isPrivacy ? '12. Contact Us' : '13. Contact Us'}
                  </a>
                </nav>

                <div className="mt-8 border-t border-slate-200 pt-5 text-xs text-slate-500 dark:border-white/[0.08] dark:text-slate-400">
                  <p>Also read:</p>
                  <Link
                    to={altPath}
                    className="mt-1 inline-block text-sm font-medium text-[#2948D6] underline underline-offset-4 decoration-[#2948D6]/30 hover:decoration-[#2948D6] dark:text-[#67E8F9] dark:decoration-[#67E8F9]/30"
                  >
                    {altLabel}
                  </Link>
                </div>
              </div>
            </aside>

            {/* Legal Content */}
            <div className="lg:col-span-8 space-y-10 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 border-b border-slate-200 pb-8 dark:border-white/10"
                >
                  <h2 className="font-display text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl dark:text-white">
                    {section.heading}
                  </h2>

                  {section.paragraphs?.map((paragraph, idx) => (
                    <p key={idx} className="mt-3 max-w-[70ch]">
                      {paragraph}
                    </p>
                  ))}

                  {section.bullets ? (
                    <ul className="mt-4 space-y-2.5 max-w-[68ch]">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2948D6] dark:bg-[#67E8F9]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}

              <section id="legal-contact" className="scroll-mt-24">
                <h2 className="font-display text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl dark:text-white">
                  {isPrivacy ? '12. Contact Us' : '13. Contact Us'}
                </h2>
                <p className="mt-3 max-w-[70ch]">
                  {isPrivacy
                    ? 'If you have questions about this Privacy Policy, wish to review or delete personal information we hold, or need to raise a privacy concern, please reach out directly:'
                    : 'If you have questions about these Terms & Conditions, project contracts, or acceptable use of this website, please contact us directly:'}
                </p>

                <ul className="mt-5 space-y-3 text-sm text-slate-700 dark:text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#2948D6] dark:text-[#67E8F9]" />
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="font-medium hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#2948D6] dark:text-[#67E8F9]" />
                    <a
                      href={getTelHref(COMPANY_INFO.phone)}
                      className="tabular-nums hover:underline"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2948D6] dark:text-[#67E8F9]" />
                    <span>{COMPANY_INFO.address}</span>
                  </li>
                </ul>

                <p className="mt-8 text-xs text-slate-500 dark:text-slate-400 max-w-[68ch]">
                  Note: These documents provide standard operational terms tailored to {COMPANY_INFO.name}. For jurisdiction-specific compliance or custom enterprise contracts, please consult qualified legal counsel.
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
