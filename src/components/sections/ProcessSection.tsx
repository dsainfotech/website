import { Code2, Compass, PenTool, Rocket } from 'lucide-react';
import { DELIVERY_PHASES } from '../../data';
import { SectionHeading } from '../common/SectionHeading';
import { StaggerContainer, StaggerItem } from '../animations/MotionPrimitives';

const PHASE_ICONS = {
  '01': Compass,
  '02': PenTool,
  '03': Code2,
  '04': Rocket,
} as const;

export function ProcessSection() {
  return (
    <section className="border-b border-slate-200 bg-[#F7F9FC] py-12 sm:py-20 lg:py-24 dark:border-white/10 dark:bg-[#0B1020]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <SectionHeading
          kicker="How We Work"
          title="Four clear phases from brief to live launch."
          description="Predictable weekly momentum with direct engineer access, written milestones, and zero hidden surprises."
        />

        <StaggerContainer className="mt-10 sm:mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {DELIVERY_PHASES.map((step) => {
            const PhaseIcon = PHASE_ICONS[step.number as keyof typeof PHASE_ICONS] ?? Compass;
            return (
              <StaggerItem key={step.number}>
                <div className="flex h-full flex-col border-t border-slate-300 pt-6 dark:border-white/15">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-white/12 dark:bg-white/[0.03] dark:text-slate-300">
                      <PhaseIcon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#4169FF] dark:text-[#22D3EE]">
                      Phase {step.number}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {step.description}
                  </p>
                  <p className="mt-auto pt-5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    Deliverable: {step.deliverable}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
