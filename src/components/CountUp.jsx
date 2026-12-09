import { useEffect, useRef, useState } from 'react';
import { useCountUp } from '../hooks/useCountUp';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { usePresentation } from './PresentationContext';

/**
 * Animated number counter triggered on viewport intersection or active slide.
 */
export function CountUp({
  value,
  prefix = '',
  suffix = '',
  duration = 1000,
  className = '',
}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const { isPresenting } = usePresentation();
  const [inView, setInView] = useState(isPresenting);

  useEffect(() => {
    if (isPresenting) {
      setInView(true);
      return undefined;
    }

    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isPresenting]);

  const count = useCountUp(value, {
    duration,
    active: inView,
    reducedMotion,
  });

  return (
    <span ref={ref} className={className}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}
