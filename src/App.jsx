import { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CursorGlow } from './components/CursorGlow';
import { Navbar } from './components/Navbar';
import { PresentationContext } from './components/PresentationContext';
import { PresenterMode } from './components/PresenterMode';
import { ProgressBar } from './components/ProgressBar';
import { BRAND_NAME, SECTIONS, SLOGAN } from './config';
import { useActiveSection } from './hooks/useActiveSection';
import { useLenis } from './hooks/useLenis';
import { useReducedMotion } from './hooks/useReducedMotion';
import { ClosingSlide } from './sections/ClosingSlide';
import { Conclusion } from './sections/Conclusion';
import { Competitors } from './sections/Competitors';
import { Hero } from './sections/Hero';
import { Innovation } from './sections/Innovation';
import { LogoSlogan } from './sections/LogoSlogan';
import { MarketingMix } from './sections/MarketingMix';
import { ProblemSolution } from './sections/ProblemSolution';
import { Prototype } from './sections/Prototype';
import { Recommendation } from './sections/Recommendation';
import { Sommaire } from './sections/Sommaire';
import { Swot } from './sections/Swot';

const SECTION_COMPONENTS = {
  hero: Hero,
  sommaire: Sommaire,
  'problem-solution': ProblemSolution,
  'logo-slogan': LogoSlogan,
  swot: Swot,
  'marketing-mix': MarketingMix,
  competitors: Competitors,
  prototype: Prototype,
  innovation: Innovation,
  recommendation: Recommendation,
  conclusion: Conclusion,
  closing: ClosingSlide,
};

export default function App() {
  const reducedMotion = useReducedMotion();
  const [isPresenting, setIsPresenting] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const sectionIds = useMemo(() => SECTIONS.map((s) => s.id), []);
  const [activeSection] = useActiveSection(sectionIds, !isPresenting);

  // Smooth scrolling active only in scroll mode and when reduced motion is off
  useLenis({ disabled: isPresenting || reducedMotion });

  // Sync page title with BRAND_NAME
  useEffect(() => {
    document.title = `${BRAND_NAME} — ${SLOGAN}`;
  }, []);

  const enterPresenterMode = useCallback(
    (startIndex) => {
      if (typeof startIndex === 'number') {
        setCurrentSlide(startIndex);
      } else {
        const idx = sectionIds.indexOf(activeSection);
        setCurrentSlide(idx >= 0 ? idx : 0);
      }
      setIsPresenting(true);
    },
    [activeSection, sectionIds]
  );

  const exitPresenterMode = useCallback(() => {
    const targetId = SECTIONS[currentSlide]?.id;
    setIsPresenting(false);

    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }

    if (targetId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
      });
    }
  }, [currentSlide]);

  // Global keyboard shortcut: press "P" to toggle Presenter Mode
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.key.toLowerCase() === 'p') {
        e.preventDefault();
        if (isPresenting) {
          exitPresenterMode();
        } else {
          enterPresenterMode();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPresenting, enterPresenterMode, exitPresenterMode]);

  const renderSlide = useCallback((sectionId) => {
    const Component = SECTION_COMPONENTS[sectionId];
    return Component ? <Component /> : null;
  }, []);

  const contextValue = useMemo(
    () => ({
      isPresenting,
      currentSlide,
      totalSlides: SECTIONS.length,
      enterPresenterMode,
      exitPresenterMode,
      goToSlide: setCurrentSlide,
    }),
    [isPresenting, currentSlide, enterPresenterMode, exitPresenterMode]
  );

  return (
    <MotionConfig reducedMotion="user">
      <PresentationContext.Provider value={contextValue}>
        <ProgressBar />
        <CursorGlow />
        <Navbar activeSection={activeSection} />

        {isPresenting ? (
          <PresenterMode
            currentSlide={currentSlide}
            setCurrentSlide={setCurrentSlide}
            onExit={exitPresenterMode}
            renderSlide={renderSlide}
          />
        ) : (
          <main id="main-content">
            <Hero />
            <Sommaire />
            <ProblemSolution />
            <LogoSlogan />
            <Swot />
            <MarketingMix />
            <Competitors />
            <Prototype />
            <Innovation />
            <Recommendation />
            <Conclusion />
            <ClosingSlide />
          </main>
        )}
      </PresentationContext.Provider>
    </MotionConfig>
  );
}
