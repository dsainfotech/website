import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO, CONTACT_DETAILS, SITE_CONFIG, SITE_METRICS } from '../../data';
import { LinkButton } from '../ui/Button';
import { SafeImage } from '../common/SafeImage';
import { EASE_SETTLE } from '../animations/MotionPrimitives';

export function HeroSection() {
  return (
    <section className="relative border-b border-slate-200 dark:border-white/[0.08] -mt-[68px] pt-[112px] pb-14 sm:pt-[144px] sm:pb-20 lg:pb-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <motion.p
              initial={{ opacity: 1, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE_SETTLE }}
              className="text-[13px] font-medium text-slate-600 dark:text-slate-400"
            >
              {SITE_CONFIG.shortLocation}
              <span aria-hidden="true" className="mx-2 text-slate-400 dark:text-slate-600">·</span>
              Software Engineering Studio
            </motion.p>

            <motion.h1
              initial={{ opacity: 1, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_SETTLE }}
              className="mt-5 font-display text-[clamp(2.35rem,4.7vw,4rem)] font-semibold tracking-[-0.035em] text-balance text-slate-950 dark:text-white leading-[1.04]"
            >
              Software built for real business growth.
            </motion.h1>

            <motion.p
              initial={{ opacity: 1, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: EASE_SETTLE }}
              className="mt-6 text-[15px] sm:text-[17px] leading-[1.6] text-slate-600 dark:text-slate-300 max-w-[46ch]"
            >
              We design, engineer, and maintain custom websites, mobile apps, SaaS platforms, and internal systems for startups and growing businesses in {CONTACT_DETAILS.regionalLocation} and worldwide.
            </motion.p>

            <motion.div
              initial={{ opacity: 1, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: EASE_SETTLE }}
              className="mt-9 flex flex-wrap items-center gap-6"
            >
              <LinkButton to="/get-a-quote" size="lg">
                <span>Start Your Project</span>
                <ArrowRight className="h-4 w-4" />
              </LinkButton>
              <Link
                to="/portfolio"
                className="group inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium text-slate-800 underline decoration-slate-300 underline-offset-[6px] transition-colors hover:text-[#2948D6] hover:decoration-[#2948D6] dark:text-slate-200 dark:decoration-white/25 dark:hover:text-[#67E8F9] dark:hover:decoration-[#67E8F9]"
              >
                <span>View selected work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
            </motion.div>

            <div className="mt-12 border-t border-slate-200 pt-5 dark:border-white/[0.08]">
              <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400">
                {SITE_CONFIG.heroAudienceLine}
              </p>
            </div>
          </div>

          {/* Right Framed Studio Photograph (clean, no overlaid text badge) */}
          <motion.figure
            initial={{ opacity: 1, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: EASE_SETTLE }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-lg bg-slate-100 dark:bg-[#0B1020]">
              <SafeImage
                src={COMPANY_INFO.heroImage}
                alt="DSA Infotech studio desk with minimalist laptop, notebook, and natural morning light"
                accent="electric"
                fallbackTitle={`${SITE_CONFIG.name} Studio`}
                containerClassName="aspect-[4/3] w-full"
                className="h-full w-full object-cover"
                priority
                width={1200}
                height={896}
              />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span>Strategy, design, engineering &amp; cloud under one roof</span>
              <span className="font-mono tabular-nums text-slate-600 dark:text-slate-400">
                {SITE_METRICS.serviceCount} capabilities · {SITE_METRICS.projectCount}+ builds
              </span>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
