import { useEffect, useState } from 'react';

/**
 * Animates a number from 0 to `target` using requestAnimationFrame.
 */
export function useCountUp(target, { duration = 1100, active = true, reducedMotion = false } = {}) {
  const [value, setValue] = useState(() => (reducedMotion ? target : 0));

  useEffect(() => {
    if (!active) return undefined;
    if (reducedMotion || target === 0) {
      setValue(target);
      return undefined;
    }

    let frameId;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    setValue(0);
    frameId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frameId);
  }, [target, duration, active, reducedMotion]);

  return value;
}
