import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Building2, ChevronDown, Play } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { Button } from '../components/Button';
import { usePresentation } from '../components/PresentationContext';
import { SectionWrapper } from '../components/SectionWrapper';
import { MOTION_EASE } from '../config';
import { CONTENT } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Section 1: Hero (Dark)
 * Introduces the brand, slogan word-by-word, presenter details, and parallax particle background.
 */
export function Hero() {
  const reducedMotion = useReducedMotion();
  const { enterPresenterMode, isPresenting } = usePresentation();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const { hero } = CONTENT;

  // Deterministic 24 particles (mix of dots and subtle mini building silhouettes)
  const particles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, idx) => ({
        id: idx,
        left: `${(idx * 37 + 11) % 94 + 3}%`,
        top: `${(idx * 53 + 7) % 86 + 7}%`,
        size: idx % 4 === 0 ? 18 : (idx % 3) * 3 + 4,
        isBuilding: idx % 5 === 0,
        depth: ((idx % 4) + 1) * 7,
        duration: 4 + (idx % 4) * 1.1,
        delay: (idx % 5) * 0.35,
      })),
    []
  );

  const handleMouseMove = (e) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x: nx, y: ny });
  };

  const scrollToNext = () => {
    const next = document.getElementById('problem-solution');
    if (next) next.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <SectionWrapper
      id="hero"
      theme="dark"
      noClip
      className="min-h-screen flex items-center !pt-20 sm:!pt-24 !pb-8 sm:!pb-10"
    >
      {/* Interactive atmospheric backdrop */}
      <div
        onMouseMove={handleMouseMove}
        className="relative"
      >
        {/* Slow animated gradient mesh */}
        {!reducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-24 overflow-hidden"
          >
            <motion.div
              animate={{
                scale: [1, 1.08, 1],
                x: [0, 20, 0],
                y: [0, -14, 0],
              }}
              transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-24 left-1/4 w-[420px] h-[420px] rounded-full bg-navy-700/25 blur-3xl"
            />
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                x: [0, -18, 0],
                y: [0, 16, 0],
              }}
              transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-0 right-1/5 w-[360px] h-[360px] rounded-full bg-amberBrand-600/15 blur-3xl"
            />
          </div>
        )}

        {/* Floating building/dot particles with mouse parallax */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-16 overflow-hidden"
        >
          {particles.map((p) => (
            <motion.div
              key={p.id}
              style={{
                left: p.left,
                top: p.top,
                transform: reducedMotion
                  ? undefined
                  : `translate3d(${pointer.x * p.depth}px, ${pointer.y * p.depth}px, 0)`,
              }}
              animate={
                reducedMotion
                  ? undefined
                  : { y: [0, -10, 0], opacity: [0.22, 0.5, 0.22] }
              }
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute transition-transform duration-300 ease-out"
            >
              {p.isBuilding ? (
                <Building2
                  className="text-navy-soft/25"
                  style={{ width: p.size, height: p.size }}
                />
              ) : (
                <span
                  className="block rounded-full bg-amberBrand-400/25"
                  style={{ width: p.size, height: p.size }}
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Main Hero content */}
        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Eyebrow pill */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: MOTION_EASE }}
            className="inline-flex items-center gap-2 rounded-full glass-surface px-4 py-1.5 text-xs font-semibold tracking-wide text-navy-soft mb-5 sm:mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-amberBrand-400" />
            <span>{hero.badge}</span>
          </motion.div>

          {/* Animated Logo Tile */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.72 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: MOTION_EASE }}
            className="mb-4 sm:mb-5"
          >
            <motion.div
              animate={reducedMotion ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <BrandLogo size={80} />
            </motion.div>
          </motion.div>

          {/* Brand Name */}
          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: MOTION_EASE }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white"
          >
            {hero.brandName}
          </motion.h1>

          {/* Slogan word-by-word reveal */}
          <p className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
            {hero.sloganWords.map((word, index) => (
              <motion.span
                key={word}
                initial={reducedMotion ? false : { opacity: 0, y: 16, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.55,
                  delay: 0.25 + index * 0.16,
                  ease: MOTION_EASE,
                }}
                className={
                  index === 1 ? 'text-amber-gradient' : 'text-white/95'
                }
              >
                {word}
              </motion.span>
            ))}
          </p>

          {/* Subtitle */}
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.68, ease: MOTION_EASE }}
            className="mt-4 sm:mt-5 max-w-2xl text-base sm:text-xl text-navy-soft leading-relaxed"
          >
            {hero.subtitle}
          </motion.p>

          {/* Presenter metadata */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8, ease: MOTION_EASE }}
            className="mt-4 sm:mt-5 space-y-1 text-xs sm:text-sm text-navy-muted"
          >
            <p className="font-semibold text-white/90">{hero.presenterLine}</p>
            <p>{hero.founderDetail}</p>
            <p className="pt-0.5 text-sm sm:text-base font-medium text-navy-soft">
              {hero.supervisedBy}
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9, ease: MOTION_EASE }}
            className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-4"
          >
            {!isPresenting && (
              <Button
                variant="amber"
                onClick={() => enterPresenterMode(0)}
                className="px-6 py-3 text-base"
              >
                <Play className="w-4 h-4 fill-current" />
                {hero.primaryCta}
              </Button>
            )}

            {!isPresenting && (
              <Button variant="glass" onClick={scrollToNext} className="px-6 py-3 text-base">
                {hero.secondaryCta}
                <ArrowDown className="w-4 h-4" />
              </Button>
            )}
          </motion.div>

          {/* Scroll indicator */}
          {!isPresenting && (
            <motion.button
              type="button"
              onClick={scrollToNext}
              aria-label="Scroll to next section"
              animate={reducedMotion ? undefined : { y: [0, 7, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-6 sm:mt-8 inline-flex flex-col items-center gap-1 text-xs text-navy-muted hover:text-amberBrand-400 transition-colors"
            >
              <span>{hero.scrollHint}</span>
              <ChevronDown className="w-5 h-5" />
            </motion.button>
          )}
        </div>

        {/* Prototype QR Code Card (bottom-right on large screens, below content on mobile) */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.95, ease: MOTION_EASE }}
          className="relative z-10 mt-6 mx-auto w-fit lg:mt-0 lg:absolute lg:bottom-0 lg:right-0"
        >
          <div className="bg-white rounded-2xl p-3 shadow-glass-card border border-white/80 flex flex-col items-center">
            <img
              src="/qrcode.png"
              alt="QR code for SyndicApp prototype"
              className="w-[164px] h-[164px] xl:w-[180px] xl:h-[180px] object-contain block"
            />
            <p className="mt-1.5 text-xs font-semibold text-ink-primary text-center">
              {hero.qrCaption}
            </p>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
