import { motion } from 'framer-motion';
import { MOTION_EASE } from '../config';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Brand logo matching the real application icon:
 * Rounded-square (~24% radius) amber-to-orange gradient tile with orange glow
 * and a white outlined building icon with 3x3 windows and arched entrance.
 */
export function BrandLogo({
  size = 64,
  animatedBuildUp = false,
  className = '',
}) {
  const reducedMotion = useReducedMotion();
  const shouldAnimate = animatedBuildUp && !reducedMotion;

  const windowDots = [
    { cx: 20, cy: 19 },
    { cx: 24, cy: 19 },
    { cx: 28, cy: 19 },
    { cx: 20, cy: 23.5 },
    { cx: 24, cy: 23.5 },
    { cx: 28, cy: 23.5 },
    { cx: 20, cy: 28 },
    { cx: 24, cy: 28 },
    { cx: 28, cy: 28 },
  ];

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative inline-flex items-center justify-center rounded-logo select-none shadow-amber-glow ${className}`}
      aria-hidden="true"
    >
      {/* Gradient background tile */}
      <motion.div
        className="absolute inset-0 rounded-logo bg-amber-gradient"
        initial={shouldAnimate ? { opacity: 0, scale: 0.88 } : false}
        animate={shouldAnimate ? { opacity: 1, scale: 1 } : undefined}
        transition={{ duration: 0.65, delay: 0.55, ease: MOTION_EASE }}
      />

      {/* Subtle inner dark border when tile hasn't filled yet during build-up */}
      {shouldAnimate && (
        <div className="absolute inset-0 rounded-logo border border-white/20 bg-white/5" />
      )}

      {/* White outlined building matching the uploaded app icon */}
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="relative z-10 w-[62%] h-[62%]"
      >
        {/* Outer building outline */}
        <motion.rect
          x="13"
          y="11.5"
          width="22"
          height="26"
          rx="3"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinejoin="round"
          initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
          animate={shouldAnimate ? { pathLength: 1, opacity: 1 } : undefined}
          transition={{ duration: 0.75, ease: MOTION_EASE }}
        />

        {/* Bottom entrance door arch */}
        <motion.path
          d="M20.5 37.5V33.2C20.5 31.985 21.485 31 22.7 31H25.3C26.515 31 27.5 31.985 27.5 33.2V37.5"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
          animate={shouldAnimate ? { pathLength: 1, opacity: 1 } : undefined}
          transition={{ duration: 0.55, delay: 0.35, ease: MOTION_EASE }}
        />

        {/* 3x3 apartment window dots */}
        {windowDots.map((dot, idx) => (
          <motion.circle
            key={`${dot.cx}-${dot.cy}`}
            cx={dot.cx}
            cy={dot.cy}
            r="1.45"
            fill="#FFFFFF"
            initial={shouldAnimate ? { scale: 0, opacity: 0 } : false}
            animate={shouldAnimate ? { scale: 1, opacity: 1 } : undefined}
            transition={{
              duration: 0.25,
              delay: 0.45 + idx * 0.04,
              ease: MOTION_EASE,
            }}
          />
        ))}
      </svg>
    </div>
  );
}
