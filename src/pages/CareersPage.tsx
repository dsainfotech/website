import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Compass,
  GraduationCap,
  HeartPulse,
  Laptop,
  Mail,
  MapPin,
  Users,
  Wallet,
} from 'lucide-react';
import { buildBreadcrumbSchema, SEO, SITE_URL } from '../components/common/SEO';
import {
  EASE_SETTLE,
  PageTransition,
  StaggerContainer,
  StaggerItem,
} from '../components/animations/MotionPrimitives';
import { SectionHeading } from '../components/common/SectionHeading';
import { CareerApplicationForm } from '../components/forms/CareerApplicationForm';
import { Button } from '../components/ui/Button';
import {
  CAREER_BENEFITS,
  CAREER_DEPARTMENTS,
  CAREER_FAQS,
  CAREER_HIGHLIGHTS,
  CAREER_ROLES,
  COMPANY_INFO,
  CULTURE_PRINCIPLES,
  HIRING_STEPS,
  SITE_CONFIG,
  getMailtoHref,
} from '../data';
import type { CareerBenefit, CareerDepartment, CareerRole } from '../data';
import { fetchActiveOpenRolesPublic } from '../services/dashboardService';

const BENEFIT_ICONS: Record<CareerBenefit['iconKey'], typeof Laptop> = {
  hybrid: Compass,
  pay: Wallet,
  learning: GraduationCap,
  health: HeartPulse,
  hardware: Laptop,
  mentorship: Users,
};

export default function CareersPage() {
  const [department, setDepartment] = useState<CareerDepartment>('All');
  const [expandedRoleId, setExpandedRoleId] = useState<string | null>(CAREER_ROLES[0]?.id ?? null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(CAREER_FAQS[0]?.id ?? null);
  const [selectedRole, setSelectedRole] = useState<string>(SITE_CONFIG.legal.openApplicationLabel);
  const [liveRoles, setLiveRoles] = useState<CareerRole[]>([]);

  useEffect(() => {
    let active = true;
    void fetchActiveOpenRolesPublic().then((records) => {
      if (!active || records.length === 0) return;
      setLiveRoles(
        records.map((r) => {
          const matching = CAREER_ROLES.find((base) => base.id === r.id);
          return {
            id: r.id,
            title: r.title,
            department: r.department,
            type: r.type,
            location: r.location,
            experience: r.experience,
            summary: r.summary,
            responsibilities: matching?.responsibilities ?? [],
            requirements: matching?.requirements ?? [],
          };
        })
      );
    });
    return () => {
      active = false;
    };
  }, []);

  const allRoles = useMemo(() => {
    if (liveRoles.length === 0) return CAREER_ROLES;
    const liveIds = new Set(liveRoles.map((r) => r.id));
    return [...liveRoles, ...CAREER_ROLES.filter((r) => !liveIds.has(r.id))];
  }, [liveRoles]);

  const visibleRoles =
    department === 'All'
      ? allRoles
      : allRoles.filter((role) => role.department === department);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleApplyForRole = (roleTitle: string) => {
    setSelectedRole(roleTitle);
    scrollToSection('apply');
  };

  return (
    <PageTransition>
      <SEO
        title="Careers – Join Our Engineering Team"
        description={`Explore open engineering, design, QA, and SEO roles at ${SITE_CONFIG.name} in ${SITE_CONFIG.shortLocation} or remotely. Review benefits and our 4-step hiring process.`}
        canonicalPath={SITE_CONFIG.routes.careers}
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: `Careers at ${COMPANY_INFO.name}`,
            url: `${SITE_URL}${SITE_CONFIG.routes.careers}`,
            description:
              `Hiring process, benefits, engineering culture, and open roles at ${SITE_CONFIG.name} in ${SITE_CONFIG.shortLocation} and remotely.`,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Open Roles',
            itemListElement: CAREER_ROLES.map((role, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              item: {
                '@type': 'JobPosting',
                title: role.title,
                description: role.summary,
                employmentType: role.type.includes('Contract') ? ['FULL_TIME', 'CONTRACTOR'] : 'FULL_TIME',
                hiringOrganization: {
                  '@type': 'Organization',
                  name: COMPANY_INFO.name,
                  sameAs: SITE_URL,
                },
                jobLocationType: 'TELECOMMUTE',
                applicantLocationRequirements: {
                  '@type': 'Country',
                  name: SITE_CONFIG.country,
                },
                datePosted: SITE_CONFIG.legal.isoDate,
              },
            })),
          },
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Careers', path: '/careers' },
          ]),
        ]}
      />

      {/* Hero */}
      <section className="border-b border-slate-200 py-12 sm:py-20 lg:py-24 dark:border-white/10">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#4169FF] dark:text-[#22D3EE]">
              Careers at {COMPANY_INFO.name}
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold leading-[1.1] tracking-tight text-balance text-slate-950 sm:text-4xl lg:text-5xl dark:text-white">
              Build dependable software with people who care about the craft.
            </h1>
            <p className="mt-5 max-w-[64ch] text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              From our base in {SITE_CONFIG.shortLocation} to remote collaborators across the region, we ship web platforms, mobile apps, SaaS systems, and editorial sites for real businesses. We keep teams lean, expectations clear, and feedback direct.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button type="button" size="lg" onClick={() => scrollToSection('open-roles')}>
                <span>View Open Roles</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="lg"
                onClick={() => handleApplyForRole(SITE_CONFIG.legal.openApplicationLabel)}
              >
                Send Open Application
              </Button>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 md:grid-cols-4 dark:border-white/10">
            {CAREER_HIGHLIGHTS.map((item) => (
              <div key={item.label}>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {item.label}
                </p>
                <p className="mt-1 font-display text-base font-semibold text-slate-900 sm:text-lg dark:text-white tabular-nums">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits & Perks */}
      <section className="border-b border-slate-200 bg-[#F7F9FC] py-12 sm:py-20 lg:py-24 dark:border-white/10 dark:bg-[#0B1020]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <SectionHeading
            kicker="Benefits & Support"
            title="Practical perks built for focused, sustainable work."
            description="No gimmicky office ping-pong—just meaningful support covering health, fair compensation, modern equipment, and continuous learning."
          />

          <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CAREER_BENEFITS.map((benefit) => {
              const Icon = BENEFIT_ICONS[benefit.iconKey];
              return (
                <StaggerItem key={benefit.id}>
                  <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-white/10 dark:bg-[#080D1A]">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#4169FF]/10 text-[#4169FF] dark:bg-[#22D3EE]/10 dark:text-[#22D3EE]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold text-slate-900 dark:text-white">
                      {benefit.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {benefit.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Hiring Process */}
      <section className="border-b border-slate-200 py-12 sm:py-20 lg:py-24 dark:border-white/10">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <SectionHeading
            kicker="Hiring Process"
            title="Transparent, respectful, and usually wrapped in two weeks."
            description="We know interviewing takes energy. Here is exactly what happens from the moment you hit submit to receiving a written offer."
          />

          <StaggerContainer className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {HIRING_STEPS.map((step) => (
              <StaggerItem key={step.number}>
                <div className="flex h-full flex-col border-t border-slate-300 pt-6 dark:border-white/15">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-mono text-sm font-semibold text-[#4169FF] tabular-nums dark:text-[#22D3EE]">
                      {step.number}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {step.description}
                  </p>
                  <p className="mt-auto pt-4 text-xs text-slate-500 dark:text-slate-400">
                    {step.whatToExpect}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <p className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-600 dark:border-white/10 dark:text-slate-400">
            Need interview accommodations or a different scheduling window around university or current work hours? Let us know in your application and we will gladly adjust.
          </p>
        </div>
      </section>

      {/* How We Work */}
      <section className="border-b border-slate-200 bg-[#F7F9FC] py-12 sm:py-20 lg:py-24 dark:border-white/10 dark:bg-[#0B1020]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#4169FF] dark:text-[#22D3EE]">
              How We Work
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-balance text-slate-950 sm:text-4xl dark:text-white">
              Small team standards that protect deep work.
            </h2>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
              Good software rarely comes from constant urgency. We structure our week so engineers, designers, and strategists have space to think clearly and ship with confidence.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/10 dark:border-white/10">
            {CULTURE_PRINCIPLES.map((principle) => (
              <div
                key={principle.number}
                className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6"
              >
                <span className="font-mono text-xs font-semibold text-[#4169FF] tabular-nums sm:col-span-1 sm:pt-1 dark:text-[#22D3EE]">
                  {principle.number}
                </span>
                <div className="sm:col-span-11">
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {principle.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section id="open-roles" className="scroll-mt-20 border-b border-slate-200 py-12 sm:py-20 lg:py-24 dark:border-white/10">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              kicker="Open Roles"
              title="Explore where you can make an impact."
              description="Don’t see an exact title match? Strong builders and generalists are always welcome to submit an open application."
            />

            <div
              role="tablist"
              aria-label="Filter open roles by department"
              className="flex w-fit flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-[#0B1020]"
            >
              {CAREER_DEPARTMENTS.map((dept) => {
                const active = department === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setDepartment(dept);
                      setExpandedRoleId(null);
                    }}
                    className={`min-h-[36px] cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                      active
                        ? 'bg-white text-slate-950 shadow-sm dark:bg-[#4169FF] dark:text-white'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/10 dark:border-white/10">
            {visibleRoles.map((role) => {
              const isOpen = expandedRoleId === role.id;
              return (
                <div key={role.id} className="py-2">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedRoleId(isOpen ? null : role.id)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-6 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4169FF] rounded-md"
                  >
                    <div>
                      <h3 className="font-display text-lg font-semibold text-slate-950 transition-colors group-hover:text-[#4169FF] sm:text-xl dark:text-white dark:group-hover:text-[#22D3EE]">
                        {role.title}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
                        <span>{role.department}</span>
                        <span aria-hidden="true">·</span>
                        <span>{role.type}</span>
                        <span aria-hidden="true">·</span>
                        <span>{role.location}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{role.experience}</span>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#4169FF] dark:text-[#22D3EE]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: EASE_SETTLE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pt-2">
                          <p className="max-w-3xl text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                            {role.summary}
                          </p>

                          {role.responsibilities.length > 0 || role.requirements.length > 0 ? (
                            <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
                              {role.responsibilities.length > 0 ? (
                                <div>
                                  <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                                    What you will work on
                                  </h4>
                                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                    {role.responsibilities.map((item) => (
                                      <li key={item} className="flex gap-2.5">
                                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4169FF] dark:bg-[#22D3EE]" aria-hidden="true" />
                                        <span>{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ) : null}

                              {role.requirements.length > 0 ? (
                                <div>
                                  <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                                    What we look for
                                  </h4>
                                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                    {role.requirements.map((item) => (
                                      <li key={item} className="flex gap-2.5">
                                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" aria-hidden="true" />
                                        <span>{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ) : null}
                            </div>
                          ) : null}

                          <div className="mt-6">
                            <Button
                              type="button"
                              size="md"
                              onClick={() => handleApplyForRole(role.title)}
                            >
                              <span>Apply for this role</span>
                              <ArrowRight className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Candidate FAQs */}
      <section className="border-b border-slate-200 bg-[#F7F9FC] py-12 sm:py-20 lg:py-24 dark:border-white/10 dark:bg-[#0B1020]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 flex flex-col gap-8 sm:gap-10">
          <SectionHeading
            kicker="Candidate FAQ"
            title="Common questions before applying."
            description="Quick answers on remote work, internships, our practical review step, and reapplying."
          />

          <div className="w-full divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/10 dark:border-white/10">
            {CAREER_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4169FF] rounded-md"
                  >
                    <span className="font-display text-base font-semibold text-slate-900 sm:text-lg dark:text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#4169FF] dark:text-[#22D3EE]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2, ease: EASE_SETTLE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          {faq.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="apply" className="scroll-mt-20 py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#4169FF] dark:text-[#22D3EE]">
              Apply Now
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-balance text-slate-950 sm:text-4xl dark:text-white">
              Don&apos;t see your exact title? Say hello anyway.
            </h2>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
              Send a short note and links to work you are proud of. Every message goes directly to the team reviewing candidates—no automated portals.
            </p>

            <div className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-sm text-slate-600 dark:border-white/10 dark:text-slate-400">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#4169FF] dark:text-[#22D3EE]" />
                <div>
                  <p className="font-medium text-slate-900 dark:text-slate-100">Direct Email</p>
                  <a
                    href={getMailtoHref('Career Inquiry')}
                    className="hover:text-slate-950 hover:underline dark:hover:text-white"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#4169FF] dark:text-[#22D3EE]" />
                <div>
                  <p className="font-medium text-slate-900 dark:text-slate-100">Studio Location</p>
                  <p>{COMPANY_INFO.address}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-[#0B1020]">
              <CareerApplicationForm selectedRole={selectedRole} roles={allRoles} />
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
