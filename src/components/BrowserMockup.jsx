import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Lock,
  MessageSquareWarning,
} from 'lucide-react';
import { BRAND_NAME, MOTION_EASE } from '../config';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { BrandLogo } from './BrandLogo';

/**
 * Fallback UI preview rendered cleanly if real PNG screenshots are not yet placed in /public/assets/screens/.
 */
function FallbackScreenPreview({ screen }) {
  if (screen.id === 'login') {
    return (
      <div className="w-full h-full bg-dark-section flex items-center justify-center p-6">
        <div className="w-full max-w-xs rounded-2xl glass-surface p-6 text-center">
          <div className="flex justify-center mb-3">
            <BrandLogo size={46} />
          </div>
          <p className="text-white font-bold text-lg">SyndicPro</p>
          <p className="text-xs text-navy-muted mb-4">
            (Placeholder preview — configurable as {BRAND_NAME})
          </p>
          <div className="space-y-2.5 text-left">
            <div className="h-8 rounded-lg bg-white/10 border border-white/15 px-3 flex items-center text-xs text-navy-soft">
              syndic@residence.ma
            </div>
            <div className="h-8 rounded-lg bg-white/10 border border-white/15 px-3 flex items-center text-xs text-navy-soft">
              ••••••••••
            </div>
            <div className="h-9 rounded-xl bg-amber-gradient text-navy-950 font-semibold text-xs flex items-center justify-center">
              Sign in
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (screen.id === 'dashboard') {
    return (
      <div className="w-full h-full bg-slate-50 p-5 sm:p-6 flex flex-col justify-between text-ink-primary">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-navy-800 uppercase tracking-wider">
              {BRAND_NAME} Dashboard
            </p>
            <p className="text-sm font-bold">Monthly Building Overview (Demo preview)</p>
          </div>
          <BarChart3 className="w-5 h-5 text-amberBrand-600" />
        </div>
        <div className="grid grid-cols-3 gap-3 my-4">
          {[
            { label: 'Collected', val: '85%' },
            { label: 'Budget', val: '12,400 MAD' },
            { label: 'Open issues', val: '3' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-white border border-surface-border p-3"
            >
              <p className="text-[11px] text-ink-secondary">{stat.label}</p>
              <p className="text-sm sm:text-base font-bold text-navy-800">{stat.val}</p>
            </div>
          ))}
        </div>
        <div className="flex items-end gap-2 h-24 rounded-xl bg-white border border-surface-border p-3">
          {[42, 68, 55, 84, 72, 92, 79].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-md bg-navy-800/85"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (screen.id === 'payments') {
    return (
      <div className="w-full h-full bg-slate-50 p-5 sm:p-6 flex flex-col justify-between text-ink-primary">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-navy-800" />
            <p className="text-sm font-bold">Monthly Fees Tracking (Demo preview)</p>
          </div>
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-medium">
            Online pay planned
          </span>
        </div>
        <div className="space-y-2">
          {[
            { apt: 'Apt 01 — Floor 1', status: 'Paid', ok: true },
            { apt: 'Apt 02 — Floor 1', status: 'Paid', ok: true },
            { apt: 'Apt 03 — Floor 2', status: 'Pending', ok: false },
          ].map((row) => (
            <div
              key={row.apt}
              className="flex items-center justify-between rounded-xl bg-white border border-surface-border px-3.5 py-2.5 text-xs"
            >
              <span className="font-medium">{row.apt}</span>
              <span
                className={`inline-flex items-center gap-1 font-semibold ${
                  row.ok ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {row.status}
              </span>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-ink-secondary mt-3">
          Drop your real screenshot at public/assets/screens/payments.png
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-slate-50 p-5 sm:p-6 flex flex-col justify-between text-ink-primary">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <MessageSquareWarning className="w-5 h-5 text-amberBrand-600" />
          <p className="text-sm font-bold">Charges & Expenses (Demo preview)</p>
        </div>
      </div>
      <div className="space-y-2">
        {[
          { title: 'Cleaning (Ménage)', state: '-100 DH' },
          { title: 'Water & Electricity', state: '-250 DH' },
          { title: 'Elevator maintenance', state: '-300 DH' },
        ].map((item) => (
          <div
            key={item.title}
            className="flex items-center justify-between rounded-xl bg-white border border-surface-border px-3.5 py-2.5 text-xs"
          >
            <span className="font-medium">{item.title}</span>
            <span className="px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 font-semibold">
              {item.state}
            </span>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-ink-secondary mt-3">
        Drop your real screenshot at public/assets/screens/charges.png
      </p>
    </div>
  );
}

/**
 * Realistic Chrome browser window mockup with 3D mouse-move tilt
 * and auto-playing 4-screen carousel.
 */
export function BrowserMockup({ screens, appUrlDisplay }) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [failedImages, setFailedImages] = useState({});
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView || paused || reducedMotion) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % screens.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isInView, paused, reducedMotion, screens.length]);

  const handleMouseMove = (e) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 6,
      rotateY: x * 8,
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  const currentScreen = screens[activeIdx];
  const hasImageError = Boolean(failedImages[currentScreen.id]);

  return (
    <div
      ref={containerRef}
      className="perspective-[1200px]"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        resetTilt();
        setPaused(false);
      }}
      onMouseEnter={() => setPaused(true)}
    >
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : { rotateX: tilt.rotateX, rotateY: tilt.rotateY }
        }
        transition={{ type: 'spring', stiffness: 160, damping: 20 }}
        className="rounded-2xl overflow-hidden border border-white/15 bg-navy-900/95 shadow-glass-card"
      >
        {/* Chrome top bar */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 bg-navy-950/90 border-b border-white/10">
          <div className="flex items-center gap-2 shrink-0">
            <span className="w-3 h-3 rounded-full bg-rose-400/90" />
            <span className="w-3 h-3 rounded-full bg-amber-400/90" />
            <span className="w-3 h-3 rounded-full bg-emerald-400/90" />
          </div>

          <div className="flex-1 max-w-md mx-auto flex items-center gap-2 rounded-lg bg-white/10 border border-white/10 px-3 py-1.5 text-xs text-navy-soft truncate">
            <Lock className="w-3.5 h-3.5 text-amberBrand-400 shrink-0" />
            <span className="truncate">{appUrlDisplay}</span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() =>
                setActiveIdx((prev) => (prev - 1 + screens.length) % screens.length)
              }
              aria-label="Previous screenshot"
              className="p-1.5 rounded-lg text-navy-soft hover:text-white hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIdx((prev) => (prev + 1) % screens.length)}
              aria-label="Next screenshot"
              className="p-1.5 rounded-lg text-navy-soft hover:text-white hover:bg-white/10 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Viewport area */}
        <div className="relative aspect-[16/10] w-full bg-navy-950 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScreen.id}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.01 }}
              transition={{ duration: 0.4, ease: MOTION_EASE }}
              className="w-full h-full"
            >
              {!hasImageError ? (
                <img
                  src={currentScreen.src}
                  alt={`${BRAND_NAME} ${currentScreen.title}`}
                  loading="lazy"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [currentScreen.id]: true }))
                  }
                  className="w-full h-full object-contain bg-navy-950"
                />
              ) : (
                <FallbackScreenPreview screen={currentScreen} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom caption and progress dots */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3.5 bg-navy-950/90 border-t border-white/10">
          <div>
            <p className="text-sm font-semibold text-white">
              {currentScreen.title}
            </p>
            <p className="text-xs text-navy-soft">{currentScreen.caption}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0" role="tablist" aria-label="Prototype screens">
            {screens.map((screen, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={screen.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`View ${screen.title}`}
                  onClick={() => setActiveIdx(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active
                      ? 'w-7 bg-amber-gradient'
                      : 'w-2 bg-white/25 hover:bg-white/45'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
