import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';
import { usePresentation } from '../components/PresentationContext';
import { Reveal } from '../components/Reveal';
import { SectionWrapper } from '../components/SectionWrapper';
import { TimelineStep } from '../components/TimelineStep';
import { MOTION_EASE } from '../config';
import { CONTENT } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 9: Recommendation (Light)
 * Scroll-drawn SVG vertical timeline starting December 2026 + 3 risk-mitigation cards.
 */
export function Recommendation() {
  const { recommendation } = CONTENT;
  const reducedMotion = useReducedMotion();
  const { isPresenting } = usePresentation();
  const timelineRef = useRef(null);
  const pathRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || isPresenting) return undefined;
    const line = pathRef.current;
    const container = timelineRef.current;
    if (!line || !container) return undefined;

    const length = line.getTotalLength();
    const ctx = gsap.context(() => {
      gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
      gsap.to(line, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top 75%',
          end: 'bottom 60%',
          scrub: 0.6,
        },
      });
    }, timelineRef);

    return () => ctx.revert();
  }, [reducedMotion, isPresenting]);

  return (
    <SectionWrapper id="recommendation" theme="light">
      <Reveal className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-amberBrand-600">
          {recommendation.eyebrow}
        </span>
        <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink-primary">
          {recommendation.title}
        </h2>
        <p className="mt-3 text-base text-ink-secondary">
          {recommendation.subtitle}
        </p>
      </Reveal>

      {/* Vertical SVG-backed Timeline */}
      <div ref={timelineRef} className="relative max-w-3xl mx-auto mb-14">
        {/* Background track */}
        <div
          aria-hidden="true"
          className="absolute left-[13px] top-3 bottom-6 w-[2px] bg-surface-border"
        />

        {/* Animated SVG stroke */}
        <svg
          aria-hidden="true"
          viewBox="0 0 4 400"
          preserveAspectRatio="none"
          className="absolute left-[12px] top-3 bottom-6 w-[4px] h-[calc(100%-2.25rem)] pointer-events-none"
        >
          <defs>
            <linearGradient id="timelineAmber" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
          </defs>
          {isPresenting && !reducedMotion ? (
            <motion.line
              x1="2"
              y1="0"
              x2="2"
              y2="400"
              stroke="url(#timelineAmber)"
              strokeWidth="4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.0, ease: MOTION_EASE }}
            />
          ) : (
            <line
              ref={pathRef}
              x1="2"
              y1="0"
              x2="2"
              y2="400"
              stroke="url(#timelineAmber)"
              strokeWidth="4"
            />
          )}
        </svg>

        <div>
          {recommendation.steps.map((step, idx) => (
            <TimelineStep key={step.number} step={step} index={idx} />
          ))}
        </div>
      </div>

      {/* Risks & Mitigations */}
      <div>
        <Reveal className="flex items-center justify-center gap-2 mb-6">
          <ShieldAlert className="w-5 h-5 text-navy-800" />
          <h3 className="text-xl font-bold text-ink-primary">
            {recommendation.risksTitle}
          </h3>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recommendation.risks.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <div className="light-card-surface rounded-2xl p-5 h-full">
                <p className="text-xs font-bold uppercase tracking-wider text-rose-700 mb-1">
                  Risk: {item.risk}
                </p>
                <p className="text-sm font-medium text-ink-primary leading-relaxed">
                  {item.mitigation}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
