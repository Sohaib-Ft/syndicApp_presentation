import { Reveal } from './Reveal';

/**
 * Individual step card along the vertical roadmap timeline in Section 9.
 */
export function TimelineStep({ step, index }) {
  return (
    <Reveal delay={index * 0.08} className="relative pl-10 sm:pl-12 pb-8 last:pb-0">
      {/* Node marker */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-1.5 w-7 h-7 rounded-full bg-amber-gradient text-navy-950 font-bold text-xs flex items-center justify-center shadow-amber-glow ring-4 ring-surface-light"
      >
        {step.number}
      </span>

      <div className="light-card-surface rounded-2xl p-5 hover:shadow-light-card-hover transition-shadow duration-300">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <h3 className="text-base sm:text-lg font-bold text-ink-primary">
            {step.title}
          </h3>
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-navy-800/10 text-navy-800">
            {step.timeframe}
          </span>
        </div>
        <p className="text-sm text-ink-secondary">{step.description}</p>
      </div>
    </Reveal>
  );
}
