import { motion } from 'framer-motion';
import { Check, Clock, HelpCircle, Minus, X } from 'lucide-react';
import { usePresentation } from '../components/PresentationContext';
import { Reveal } from '../components/Reveal';
import { SectionWrapper } from '../components/SectionWrapper';
import { MOTION_EASE } from '../config';
import { CONTENT } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

function CellBadge({ cell }) {
  if (cell.value === 'yes') {
    return (
      <div className="inline-flex flex-col items-center gap-1">
        <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
          <Check className="w-4 h-4 stroke-[2.5]" />
        </span>
        {cell.note && (
          <span className="text-[11px] leading-tight text-ink-secondary max-w-[150px]">
            {cell.note}
          </span>
        )}
      </div>
    );
  }

  if (cell.value === 'no') {
    return (
      <div className="inline-flex flex-col items-center gap-1">
        <span className="w-7 h-7 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center">
          <X className="w-4 h-4 stroke-[2.5]" />
        </span>
        {cell.note && (
          <span className="text-[11px] leading-tight text-ink-secondary max-w-[150px]">
            {cell.note}
          </span>
        )}
      </div>
    );
  }

  if (cell.value === 'partial') {
    return (
      <div className="inline-flex flex-col items-center gap-1">
        <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center">
          <Minus className="w-4 h-4 stroke-[2.5]" />
        </span>
        {cell.note && (
          <span className="text-[11px] leading-tight text-ink-secondary max-w-[155px]">
            {cell.note}
          </span>
        )}
      </div>
    );
  }

  if (cell.value === 'planned') {
    return (
      <div className="inline-flex flex-col items-center gap-1">
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 text-amber-900 px-2.5 py-0.5 text-[11px] font-semibold">
          <Clock className="w-3 h-3" />
          Planned
        </span>
        {cell.note && (
          <span className="text-[11px] leading-tight text-ink-secondary max-w-[150px]">
            {cell.note}
          </span>
        )}
      </div>
    );
  }

  if (cell.value === 'verify') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 px-2.5 py-0.5 text-[11px] font-medium">
        <HelpCircle className="w-3 h-3 text-slate-500" />
        {cell.label || 'To verify'}
      </span>
    );
  }

  return (
    <span className="text-xs font-semibold text-ink-primary">{cell.text}</span>
  );
}

/**
 * Section 6: Competitors (Light)
 * Compares direct and indirect alternatives with explicit verification badges.
 */
export function Competitors() {
  const { competitors } = CONTENT;
  const reducedMotion = useReducedMotion();
  const { isPresenting } = usePresentation();

  return (
    <SectionWrapper id="competitors" theme="light">
      <Reveal className="text-center max-w-3xl mx-auto mb-10">
        <span className="text-xs font-bold uppercase tracking-widest text-amberBrand-600">
          {competitors.eyebrow}
        </span>
        <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink-primary">
          {competitors.title}
        </h2>
        <p className="mt-3 text-base text-ink-secondary">{competitors.subtitle}</p>
      </Reveal>

      {/* Two Competitor Groups */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        {competitors.groups.map((group, idx) => (
          <Reveal key={group.title} delay={idx * 0.08}>
            <div className="light-card-surface rounded-2xl p-5 h-full">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="font-bold text-lg text-ink-primary">{group.title}</h3>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-navy-800/10 text-navy-800">
                  {group.badge}
                </span>
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {group.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Comparison Matrix */}
      <div className="rounded-2xl bg-white border border-surface-border shadow-light-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-surface-border">
                <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-ink-secondary">
                  Solution
                </th>
                {competitors.columns.map((col) => (
                  <th
                    key={col}
                    className="py-4 px-4 text-center text-xs font-bold uppercase tracking-wider text-ink-secondary"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {competitors.rows.map((row, rowIdx) => {
                const animProps = reducedMotion
                  ? {}
                  : isPresenting
                  ? {
                      initial: { opacity: 0, x: -16 },
                      animate: { opacity: 1, x: 0 },
                    }
                  : {
                      initial: { opacity: 0, x: -16 },
                      whileInView: { opacity: 1, x: 0 },
                      viewport: { once: true, amount: 0.2 },
                    };

                return (
                  <motion.tr
                    key={row.id}
                    {...animProps}
                    transition={{
                      duration: 0.45,
                      delay: rowIdx * 0.09,
                      ease: MOTION_EASE,
                    }}
                    className={
                      row.highlight
                        ? 'bg-amber-50/70 ring-2 ring-inset ring-amberBrand-400'
                        : 'hover:bg-slate-50/70 transition-colors'
                    }
                  >
                    <td className="py-4 px-5 font-bold text-sm text-ink-primary">
                      <div className="flex items-center gap-2">
                        {row.highlight && (
                          <span className="w-2.5 h-2.5 rounded-full bg-amberBrand-600 animate-pulse" />
                        )}
                        <span>{row.name}</span>
                      </div>
                    </td>
                    {row.cells.map((cell, cellIdx) => (
                      <td key={cellIdx} className="py-4 px-4 text-center align-middle">
                        <CellBadge cell={cell} />
                      </td>
                    ))}
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <Reveal delay={0.2} className="mt-6 text-center">
        <p className="inline-block rounded-xl bg-navy-800 text-white px-5 py-2.5 text-sm font-semibold shadow-navy-btn">
          {competitors.closingLine}
        </p>
      </Reveal>
    </SectionWrapper>
  );
}
