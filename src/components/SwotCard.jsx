import { motion } from 'framer-motion';
import { MOTION_EASE } from '../config';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { usePresentation } from './PresentationContext';

const TONE_CLASSES = {
  emerald: {
    badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
    dot: 'bg-emerald-400',
    glow: 'hover:border-emerald-400/50',
  },
  amber: {
    badge: 'bg-amber-500/20 text-amber-300 border-amber-400/30',
    dot: 'bg-amber-400',
    glow: 'hover:border-amber-400/50',
  },
  sky: {
    badge: 'bg-sky-500/20 text-sky-300 border-sky-400/30',
    dot: 'bg-sky-400',
    glow: 'hover:border-sky-400/50',
  },
  rose: {
    badge: 'bg-rose-500/20 text-rose-300 border-rose-400/30',
    dot: 'bg-rose-400',
    glow: 'hover:border-rose-400/50',
  },
};

/**
 * Glassmorphic SWOT quadrant card with directional entrance and focus-dimming hover.
 */
export function SwotCard({
  quadrant,
  icon: Icon,
  direction = { x: 0, y: 24 },
  delay = 0,
  isDimmed = false,
  isHighlighted = false,
  onHoverStart,
  onHoverEnd,
}) {
  const reducedMotion = useReducedMotion();
  const { isPresenting } = usePresentation();
  const tone = TONE_CLASSES[quadrant.tone] || TONE_CLASSES.amber;

  const initial = reducedMotion
    ? { opacity: 1 }
    : { opacity: 0, x: direction.x, y: direction.y };

  const target = { opacity: isDimmed ? 0.52 : 1, x: 0, y: 0, scale: isHighlighted ? 1.015 : 1 };

  const motionProps = isPresenting
    ? { initial, animate: target }
    : {
        initial,
        whileInView: target,
        animate: { opacity: isDimmed ? 0.52 : 1, scale: isHighlighted ? 1.015 : 1 },
        viewport: { once: true, amount: 0.2 },
      };

  return (
    <motion.article
      {...motionProps}
      transition={{ duration: 0.6, delay, ease: MOTION_EASE }}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className={`glass-surface rounded-2xl p-6 shadow-glass-card transition-colors duration-300 ${tone.glow}`}
    >
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center">
            <Icon className="w-5 h-5 text-amberBrand-400" />
          </div>
          <h3 className="text-xl font-bold text-white">{quadrant.label}</h3>
        </div>
        <span
          className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${tone.badge}`}
        >
          {quadrant.tag}
        </span>
      </div>

      <ul className="space-y-2.5">
        {quadrant.points.map((point, idx) => {
          const text = typeof point === 'string' ? point : point.text;
          const sourceLabel = typeof point === 'string' ? null : point.sourceLabel;
          const sourceUrl = typeof point === 'string' ? null : point.sourceUrl;

          return (
            <motion.li
              key={text}
              initial={reducedMotion ? false : { opacity: 0, x: -10 }}
              whileInView={isPresenting || reducedMotion ? undefined : { opacity: 1, x: 0 }}
              animate={isPresenting && !reducedMotion ? { opacity: 1, x: 0 } : undefined}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: delay + 0.15 + idx * 0.08,
                ease: MOTION_EASE,
              }}
              className="flex items-start gap-2.5 text-sm text-white/90"
            >
              <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${tone.dot}`} />
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span>{text}</span>
                {sourceUrl && sourceLabel && (
                  <a
                    href={sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-md bg-white/10 hover:bg-white/20 border border-white/15 px-1.5 py-0.5 text-[11px] font-medium text-sky-200 transition-colors"
                  >
                    {sourceLabel}
                  </a>
                )}
              </div>
            </motion.li>
          );
        })}
      </ul>
    </motion.article>
  );
}
