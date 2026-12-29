import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, CheckCircle2, Palette } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { GlassCard } from '../components/GlassCard';
import { usePresentation } from '../components/PresentationContext';
import { Reveal } from '../components/Reveal';
import { SectionWrapper } from '../components/SectionWrapper';
import { MOTION_EASE } from '../config';
import { CONTENT } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

const MEANING_ICONS = {
  building: Building2,
  check: CheckCircle2,
  palette: Palette,
};

/**
 * Section 3: Logo and Slogan (Dark)
 * Features animated SVG stroke build-up of the brand logo and sequential slogan highlights.
 */
export function LogoSlogan() {
  const { logoSlogan } = CONTENT;
  const reducedMotion = useReducedMotion();
  const { isPresenting } = usePresentation();
  const [activeWordIdx, setActiveWordIdx] = useState(0);
  const wordRefs = useRef([]);

  // Highlight each slogan word sequentially in presenter mode or on scroll
  useEffect(() => {
    if (reducedMotion) return undefined;

    if (isPresenting) {
      const interval = setInterval(() => {
        setActiveWordIdx((prev) => (prev + 1) % logoSlogan.sloganSteps.length);
      }, 2200);
      return () => clearInterval(interval);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-word-idx'));
            if (!Number.isNaN(idx)) setActiveWordIdx(idx);
          }
        });
      },
      { rootMargin: '-38% 0px -38% 0px', threshold: 0.4 }
    );

    wordRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isPresenting, reducedMotion, logoSlogan.sloganSteps.length]);

  return (
    <SectionWrapper id="logo-slogan" theme="dark">
      <div id="logo" className="scroll-mt-24">
      <Reveal className="text-center max-w-3xl mx-auto mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-amberBrand-400">
          {logoSlogan.eyebrow}
        </span>
        <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          {logoSlogan.title}
        </h2>
        <p className="mt-3 text-sm text-navy-soft">{logoSlogan.brandNote}</p>
      </Reveal>

      {/* Large Logo Build-up + 3 Meaning Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
        <Reveal className="lg:col-span-4 flex flex-col items-center justify-center">
          <div className="p-8 rounded-3xl glass-surface flex flex-col items-center gap-4">
            <BrandLogo size={124} animatedBuildUp />
            <span className="text-xs font-medium tracking-wide text-navy-soft">
              Brand icon build-up
            </span>
          </div>
        </Reveal>

        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {logoSlogan.logoMeanings.map((item, idx) => {
            const Icon = MEANING_ICONS[item.icon] || Building2;
            return (
              <Reveal key={item.id} delay={0.1 + idx * 0.1}>
                <GlassCard className="p-5 h-full">
                  <div className="w-10 h-10 rounded-xl bg-amber-gradient flex items-center justify-center mb-4 shadow-amber-glow">
                    <Icon className="w-5 h-5 text-navy-950" />
                  </div>
                  <h3 className="font-bold text-base text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-navy-soft leading-relaxed">
                    {item.description}
                  </p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Slogan Breakdown */}
      <div className="space-y-3 max-w-4xl mx-auto">
        {logoSlogan.sloganSteps.map((step, idx) => {
          const highlighted = idx === activeWordIdx;
          return (
            <motion.div
              key={step.word}
              ref={(el) => {
                wordRefs.current[idx] = el;
              }}
              data-word-idx={idx}
              onMouseEnter={() => setActiveWordIdx(idx)}
              animate={
                reducedMotion
                  ? undefined
                  : {
                      scale: highlighted ? 1.015 : 1,
                      opacity: highlighted ? 1 : 0.72,
                    }
              }
              transition={{ duration: 0.35, ease: MOTION_EASE }}
              className={`rounded-2xl px-6 py-4 border transition-colors duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                highlighted
                  ? 'bg-white/10 border-amberBrand-400/60 shadow-glass-card'
                  : 'bg-white/[0.04] border-white/10'
              }`}
            >
              <span
                className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
                  highlighted ? 'text-amber-gradient' : 'text-white'
                }`}
              >
                {step.word}
              </span>
              <span className="text-sm sm:text-base text-navy-soft">
                {step.meaning}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Alternative slogans row */}
      <Reveal delay={0.25} className="mt-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-navy-muted mb-3">
          {logoSlogan.alternativesLabel}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {logoSlogan.alternatives.map((alt) => (
            <span
              key={alt}
              className="rounded-full glass-surface px-4 py-2 text-xs sm:text-sm text-white/90"
            >
              “{alt}”
            </span>
          ))}
        </div>
      </Reveal>
      </div>
    </SectionWrapper>
  );
}
