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
    <section className="border-t border-white/10 bg-[#080D1A] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-[13px] font-medium text-[#67E8F9]">
                Start a conversation
              </p>
              <h2 className="mt-4 font-display text-[clamp(1.85rem,3.6vw,3rem)] font-semibold tracking-[-0.03em] text-white leading-[1.08] max-w-[18ch]">
                {title}
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-[15px] sm:text-base leading-[1.6] text-slate-300 max-w-[46ch]">
                {description}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <LinkButton to="/get-a-quote" size="lg">
                  <span>{SITE_CONFIG.cta.primaryLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </LinkButton>
                <Link
                  to="/contact"
                  className="group inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium text-slate-200 underline decoration-white/25 underline-offset-[6px] transition-colors hover:text-white hover:decoration-white"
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
