import { STATS_DATA } from '../../data';
import { CounterNumber } from '../common/CounterNumber';
import { Reveal } from '../animations/MotionPrimitives';

export function StatsSection() {
  return (
    <section
      id="metrics"
      className="border-b border-slate-200 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <dl className="grid grid-cols-2 lg:grid-cols-4 divide-slate-200 dark:divide-white/[0.08] lg:divide-x">
            {STATS_DATA.map((stat, idx) => (
              <div
                key={stat.id}
                className={`flex flex-col gap-1 py-8 sm:py-11 ${
                  idx % 2 === 1 ? 'pl-6 sm:pl-8 lg:pl-10' : 'pr-6 sm:pr-8 lg:pr-10'
                } ${idx > 0 ? 'lg:pl-10' : 'lg:pl-0'} ${
                  idx < STATS_DATA.length - 1 ? 'lg:pr-10' : 'lg:pr-0'
                } ${idx >= 2 ? 'border-t border-slate-200 dark:border-white/[0.08] lg:border-t-0' : ''}`}
              >
                <dt className="mt-2 text-sm font-medium text-slate-900 dark:text-slate-100">
                  <span className="block">{stat.label}</span>
                  <span className="mt-0.5 block text-xs font-normal text-slate-600 dark:text-slate-400">
                    {stat.note}
                  </span>
                </dt>
                <dd className="order-first font-display text-3xl sm:text-[2.5rem] font-semibold tracking-[-0.03em] text-slate-950 dark:text-white tabular-nums leading-none">
                  <CounterNumber value={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
