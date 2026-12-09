import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Infinite horizontal marquee for technology stack badges.
 * Falls back to a clean static wrapped list when reduced motion is enabled.
 */
export function Marquee({ items }) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <div className="flex flex-wrap justify-center gap-2.5">
        {items.map((item) => (
          <span
            key={item}
            className="glass-surface rounded-full px-4 py-1.5 text-xs font-medium text-navy-soft"
          >
            {item}
          </span>
        ))}
      </div>
    );
  }

  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <motion.div
        className="flex w-max gap-3"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration: 20,
        }}
      >
        {doubled.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="glass-surface rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium text-white/90 whitespace-nowrap"
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
