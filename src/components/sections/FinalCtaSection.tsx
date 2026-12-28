import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LinkButton } from '../ui/Button';
import { Reveal } from '../animations/MotionPrimitives';
import { SITE_CONFIG } from '../../data';

interface FinalCtaProps {
  title?: string;
  description?: string;
}

export function FinalCtaSection({
  title = SITE_CONFIG.cta.defaultTitle,
  description = SITE_CONFIG.cta.defaultDescription,
}: FinalCtaProps) {
  return (
    <section className="py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#080D1A] px-6 py-12 sm:px-14 sm:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 grid-pattern-dark opacity-60"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_50%_0%,rgba(79,121,255,0.22),transparent_70%)]"
            />

            <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
              <h2 className="font-display text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-[1.12]">
                {title}
              </h2>
              <p className="mt-4 sm:mt-5 text-[15px] sm:text-lg leading-relaxed text-slate-300">
                {description}
              </p>
              <div className="mt-8 sm:mt-9 flex flex-wrap items-center justify-center gap-6">
                <LinkButton to="/get-a-quote" size="lg">
                  <span>{SITE_CONFIG.cta.primaryLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </LinkButton>
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-1.5 py-2 text-[15px] font-medium text-slate-200 transition-colors hover:text-white"
                >
                  <span>{SITE_CONFIG.cta.secondaryLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
