import { STATS_DATA } from '../../data';
import { CounterNumber } from '../common/CounterNumber';
import { Reveal } from '../animations/MotionPrimitives';

export function StatsSection() {
  return (
    <section
      id="metrics"
      className="border-b border-slate-200 bg-[#F7F9FC] dark:border-white/10 dark:bg-[#0B1020]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-slate-200 dark:divide-white/10 lg:divide-x">
            {STATS_DATA.map((stat, idx) => (
              <div
                key={stat.id}
                className={`flex flex-col gap-1.5 py-8 sm:py-10 ${
                  idx % 2 === 1 ? 'pl-6 sm:pl-8 lg:pl-8' : 'pr-6 sm:pr-8 lg:pr-8'
                } ${idx > 0 ? 'lg:pl-8' : 'lg:pl-0'} ${
                  idx < STATS_DATA.length - 1 ? 'lg:pr-8' : 'lg:pr-0'
                } ${idx >= 2 ? 'border-t border-slate-200 dark:border-white/10 lg:border-t-0' : ''}`}
              >
                <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white tabular-nums">
                  <CounterNumber value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {stat.label}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {stat.note}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
