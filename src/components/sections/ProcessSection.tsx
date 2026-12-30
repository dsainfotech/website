import { DELIVERY_PHASES } from '../../data';
import { StaggerContainer, StaggerItem } from '../animations/MotionPrimitives';

export function ProcessSection() {
  return (
    <section className="border-b border-white/10 bg-[#080D1A] py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-[13px] font-medium text-[#67E8F9]">
            How We Work
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.65rem,3vw,2.5rem)] font-semibold tracking-[-0.03em] text-white leading-[1.12]">
            Four clear phases from brief to live launch.
          </h2>
          <p className="mt-3 text-[15px] sm:text-base leading-[1.6] text-slate-300 max-w-[56ch]">
            Predictable weekly momentum with direct engineer access, written milestones, and zero hidden surprises.
          </p>
        </div>

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {DELIVERY_PHASES.map((step) => (
            <StaggerItem key={step.number}>
              <div className="flex h-full flex-col border-t border-white/15 pt-6">
                <span className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.04em] tabular-nums text-[#67E8F9]">
                  {step.number}
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-[-0.02em] text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.6] text-slate-300">
                  {step.description}
                </p>
                <p className="mt-auto pt-6 text-xs text-slate-400">
                  {step.deliverable}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
