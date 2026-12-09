import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { usePresentation } from './PresentationContext';

gsap.registerPlugin(ScrollTrigger);

/**
 * Wraps each of the 10 presentation sections.
 * Applies dark or light design tokens, generous 8px-grid spacing,
 * and a GSAP ScrollTrigger clip-path transition in scrollable mode.
 */
export function SectionWrapper({
  id,
  theme = 'dark',
  children,
  className = '',
  noClip = false,
}) {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { isPresenting } = usePresentation();

  useEffect(() => {
    if (isPresenting || reducedMotion || noClip) return undefined;
    const el = contentRef.current;
    if (!el) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          clipPath: 'inset(3% 0% 3% 0% round 20px)',
        },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            end: 'top 38%',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isPresenting, reducedMotion, noClip]);

  const themeClasses =
    theme === 'dark'
      ? 'bg-dark-section text-white'
      : 'bg-light-section text-ink-primary';

  const spacingClasses = isPresenting
    ? 'flex-1 min-h-full w-full flex items-center py-16 sm:py-20 px-4 sm:px-8'
    : 'py-24 lg:py-32 px-4 sm:px-6 lg:px-8';

  return (
    <section
      ref={sectionRef}
      id={id}
      data-theme={theme}
      className={`relative overflow-hidden ${themeClasses} ${spacingClasses} ${className}`}
    >
      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-content"
      >
        {children}
      </div>
    </section>
  );
}
