import { motion, useScroll, useSpring } from 'framer-motion';
import { usePresentation } from './PresentationContext';

/**
 * Thin amber gradient progress bar pinned to the top of the viewport.
 */
export function ProgressBar() {
  const { isPresenting, currentSlide, totalSlides } = usePresentation();
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  if (isPresenting) {
    const slideProgress = ((currentSlide + 1) / totalSlides) * 100;
    return (
      <div
        className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-white/10"
        aria-hidden="true"
      >
        <motion.div
          className="h-full bg-amber-gradient"
          animate={{ width: `${slideProgress}%` }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    );
  }

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-amber-gradient"
      style={{ scaleX: smoothScroll }}
      aria-hidden="true"
    />
  );
}
