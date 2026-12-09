import { motion } from 'framer-motion';
import { MOTION_EASE } from '../config';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { usePresentation } from './PresentationContext';

/**
 * Reusable scroll & slide reveal wrapper.
 * - In scroll mode: animates once on viewport entry via whileInView.
 * - In presenter mode: animates immediately when the slide becomes active.
 */
export function Reveal({
  children,
  delay = 0,
  duration = 0.65,
  y = 22,
  x = 0,
  blur = true,
  className = '',
}) {
  const reducedMotion = useReducedMotion();
  const { isPresenting } = usePresentation();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initial = {
    opacity: 0,
    y,
    x,
    filter: blur ? 'blur(6px)' : 'blur(0px)',
  };

  const target = {
    opacity: 1,
    y: 0,
    x: 0,
    filter: 'blur(0px)',
  };

  const transition = {
    duration,
    delay,
    ease: MOTION_EASE,
  };

  if (isPresenting) {
    return (
      <motion.div
        initial={initial}
        animate={target}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initial}
      whileInView={target}
      viewport={{ once: true, amount: 0.18 }}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}
