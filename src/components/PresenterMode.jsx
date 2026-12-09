import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import { BRAND_NAME, MOTION_EASE, SECTIONS } from '../config';
import { SPEAKER_NOTES } from '../data/notes';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { BrandLogo } from './BrandLogo';
import { NotesPanel } from './NotesPanel';

/**
 * Full-screen slide-by-slide presenter mode for live oral delivery.
 * Shortcuts:
 *   ArrowRight / ArrowDown / Space -> next slide
 *   ArrowLeft / ArrowUp -> previous slide
 *   N -> toggle speaker notes
 *   F -> toggle fullscreen
 *   Esc -> exit presenter mode
 */
export function PresenterMode({
  currentSlide,
  setCurrentSlide,
  onExit,
  renderSlide,
}) {
  const reducedMotion = useReducedMotion();
  const [notesOpen, setNotesOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const total = SECTIONS.length;
  const currentMeta = SECTIONS[currentSlide];
  const currentNote = SPEAKER_NOTES[currentMeta.id];
  const isLightSlide = currentMeta.theme === 'light';

  const goNext = useCallback(() => {
    setCurrentSlide((prev) => Math.min(prev + 1, total - 1));
  }, [setCurrentSlide, total]);

  const goPrev = useCallback(() => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  }, [setCurrentSlide]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Browser blocked fullscreen or unsupported
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onExit();
      } else if (e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setNotesOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        toggleFullscreen();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goNext, goPrev, onExit, toggleFullscreen]);

  return (
    <div
      className="fixed inset-0 z-40 flex flex-col overflow-hidden bg-navy-950"
      role="region"
      aria-label="Presentation slide viewer"
    >
      {/* Top presenter toolbar */}
      <div
        className={`fixed top-3 left-4 right-4 z-50 flex items-center justify-between gap-3 pointer-events-none`}
      >
        <div
          className={`pointer-events-auto inline-flex items-center gap-2.5 rounded-xl px-3 py-1.5 backdrop-blur-md border text-xs sm:text-sm font-semibold ${
            isLightSlide
              ? 'bg-white/90 border-surface-border text-ink-primary shadow-light-card'
              : 'bg-navy-950/80 border-white/15 text-white shadow-glass-card'
          }`}
        >
          <BrandLogo size={24} />
          <span>{BRAND_NAME}</span>
          <span className="opacity-40">|</span>
          <span className="font-mono text-xs">
            {currentSlide + 1} / {total}
          </span>
        </div>

        <div
          className={`pointer-events-auto inline-flex items-center gap-1.5 rounded-xl px-2 py-1.5 backdrop-blur-md border ${
            isLightSlide
              ? 'bg-white/90 border-surface-border text-ink-primary shadow-light-card'
              : 'bg-navy-950/80 border-white/15 text-white shadow-glass-card'
          }`}
        >
          <button
            type="button"
            onClick={goPrev}
            disabled={currentSlide === 0}
            aria-label="Previous slide"
            className="p-1.5 rounded-lg disabled:opacity-35 hover:bg-amberBrand-400/20 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={currentSlide === total - 1}
            aria-label="Next slide"
            className="p-1.5 rounded-lg disabled:opacity-35 hover:bg-amberBrand-400/20 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <span className="w-px h-4 bg-current opacity-15 mx-0.5" />
          <button
            type="button"
            onClick={() => setNotesOpen((prev) => !prev)}
            aria-label="Toggle speaker notes (Shortcut: N)"
            title="Speaker notes (N)"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
              notesOpen
                ? 'bg-amber-gradient text-navy-950'
                : 'hover:bg-amberBrand-400/20'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Notes (N)</span>
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label="Toggle fullscreen (Shortcut: F)"
            title="Fullscreen (F)"
            className="p-1.5 rounded-lg hover:bg-amberBrand-400/20 transition-colors"
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>
          <button
            type="button"
            onClick={onExit}
            aria-label="Exit presenter mode (Shortcut: Esc or P)"
            title="Exit presenter mode (Esc)"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold hover:bg-rose-500/20 hover:text-rose-400 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Exit</span>
          </button>
        </div>
      </div>

      {/* Active slide viewport (scrolls vertically inside if projector height is tight) */}
      <div className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentMeta.id}
            initial={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.99 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: -18, scale: 0.99 }
            }
            transition={{ duration: 0.42, ease: MOTION_EASE }}
            className="min-h-full flex flex-col"
          >
            {renderSlide(currentMeta.id)}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Right-side dot navigator */}
      <nav
        aria-label="Slide dots"
        className="hidden md:flex fixed right-4 top-1/2 -translate-y-1/2 z-50 flex-col gap-2.5 rounded-full py-3 px-2 backdrop-blur-md bg-navy-950/55 border border-white/15"
      >
        {SECTIONS.map((sec, idx) => {
          const active = idx === currentSlide;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}: ${sec.label}`}
              title={`${idx + 1}. ${sec.label}`}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                active
                  ? 'bg-amberBrand-400 scale-125 shadow-amber-glow'
                  : 'bg-white/35 hover:bg-white/75'
              }`}
            />
          );
        })}
      </nav>

      {/* Bottom speaker notes drawer */}
      <NotesPanel
        open={notesOpen}
        note={currentNote}
        onClose={() => setNotesOpen(false)}
      />
    </div>
  );
}
