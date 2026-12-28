import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO, SITE_CONFIG, SITE_METRICS } from '../../data';
import { LinkButton } from '../ui/Button';
import { SafeImage } from '../common/SafeImage';
import { EASE_SETTLE } from '../animations/MotionPrimitives';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-slate-200 dark:border-white/10 -mt-[68px] pt-[108px] pb-14 sm:pt-[136px] sm:pb-20 lg:pb-24"
    >
      {/* Quiet architectural grid + lightweight radial tint (no heavy GPU blurs) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-pattern-light dark:grid-pattern-dark opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_20%,rgba(65,105,255,0.09),transparent_70%)] dark:bg-[radial-gradient(ellipse_60%_50%_at_80%_20%,rgba(65,105,255,0.16),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Copy Column — immediate legibility with gentle compositor settle */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <motion.p
              initial={{ opacity: 1, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE_SETTLE }}
              className="text-sm font-medium text-[#2F54EB] dark:text-[#22D3EE] tracking-tight"
            >
              {COMPANY_INFO.tagline}
            </motion.p>

            <motion.h1
              initial={{ opacity: 1, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_SETTLE }}
              className="mt-4 font-display text-[clamp(2rem,4.4vw,3.75rem)] font-bold tracking-tight text-balance text-slate-950 dark:text-white leading-[1.08]"
            >
              Software engineered for real business growth.
            </motion.h1>

            <motion.p
              initial={{ opacity: 1, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: EASE_SETTLE }}
              className="mt-5 sm:mt-6 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-[52ch]"
            >
              We design, build, and scale websites, mobile apps, SaaS platforms, and custom business software for ambitious teams in Nepal and worldwide.
            </motion.p>

            <motion.div
              initial={{ opacity: 1, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: EASE_SETTLE }}
              className="mt-8 sm:mt-9 flex flex-wrap items-center gap-6"
            >
              <LinkButton to="/get-a-quote" size="lg">
                <span>Start Your Project</span>
                <ArrowRight className="h-4 w-4" />
              </LinkButton>
              <Link
                to="/portfolio"
                className="group inline-flex items-center gap-1.5 py-2 text-[15px] font-medium text-slate-700 transition-colors hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
              >
                <span>View selected work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
            </motion.div>

            <div className="mt-10 border-t border-slate-200 pt-5 dark:border-white/10">
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {SITE_CONFIG.heroAudienceLine}
              </p>
            </div>
          </div>

          {/* Right Architectural Visual */}
          <motion.div
            initial={{ opacity: 1, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: EASE_SETTLE }}
            style={{ y: imageY }}
            className="relative flex flex-col lg:col-span-6"
          >
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-slate-200 dark:border-white/12 bg-[#080D1A] min-h-[280px] sm:min-h-[380px] lg:min-h-[460px]">
              <SafeImage
                src={COMPANY_INFO.heroImage}
                alt="Abstract layered glass and anodized dark navy geometric software architecture render"
                accent="electric"
                fallbackTitle={`${SITE_CONFIG.name} Architecture`}
                containerClassName="h-full w-full"
                className="h-full w-full object-cover"
                priority
                width={1200}
                height={670}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D1A]/85 via-[#080D1A]/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 sm:p-7">
                <div>
                  <p className="text-xs font-medium text-[#22D3EE]">Full-Lifecycle Delivery</p>
                  <p className="mt-1 font-display text-base sm:text-lg font-semibold text-white">
                    Strategy, Design, Engineering &amp; Cloud
                  </p>
                </div>
                <p className="text-xs text-slate-300 tabular-nums">
                  {SITE_METRICS.serviceCount} Core Capabilities · {SITE_METRICS.projectCount}+ Live Builds
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
