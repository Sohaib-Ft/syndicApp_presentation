import { useCallback, useEffect, useRef, useState } from 'react';
import { ClosingBuilding } from '../components/ClosingBuilding';
import { SectionWrapper } from '../components/SectionWrapper';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Slide 11 (Final Slide): Automated Closing Building Finale
 * Starts immediately when >= 60% visible (no delay, no buttons).
 * Resets on exit so returning to the slide replays cleanly.
 */
export function ClosingSlide() {
  const reducedMotion = useReducedMotion();
  const [buildingStep, setBuildingStep] = useState('idle');

  const containerRef = useRef(null);
  const timersRef = useRef([]);
  const hasTriggeredRef = useRef(false);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  }, []);

  const scheduleStep = useCallback((fn, delay) => {
    const id = setTimeout(fn, delay);
    timersRef.current.push(id);
  }, []);

  const startSequence = useCallback(() => {
    clearTimers();

    if (reducedMotion) {
      setBuildingStep('closed');
      return;
    }

    setBuildingStep('appear');
    scheduleStep(() => setBuildingStep('floors-off'), 800);
    scheduleStep(() => setBuildingStep('lobby-dim'), 3300);
    scheduleStep(() => setBuildingStep('doors-close'), 3600);
    scheduleStep(() => setBuildingStep('slam'), 5000);
    scheduleStep(() => setBuildingStep('message'), 5300);
    scheduleStep(() => setBuildingStep('closed'), 6000);
  }, [clearTimers, reducedMotion, scheduleStep]);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.6) {
          if (!hasTriggeredRef.current) {
            hasTriggeredRef.current = true;
            startSequence();
          }
        } else if (!entry.isIntersecting || entry.intersectionRatio < 0.05) {
          if (hasTriggeredRef.current) {
            hasTriggeredRef.current = false;
            clearTimers();
            setBuildingStep('idle');
          }
        }
      },
      { threshold: [0, 0.05, 0.6] }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      clearTimers();
      hasTriggeredRef.current = false;
    };
  }, [clearTimers, startSequence]);

  return (
    <SectionWrapper
      id="closing"
      theme="dark"
      className="min-h-screen flex items-center !py-8 sm:!py-12"
    >
      <div
        ref={containerRef}
        className="w-full min-h-[70vh] flex items-center justify-center"
      >
        <ClosingBuilding step={buildingStep} />
      </div>
    </SectionWrapper>
  );
}
