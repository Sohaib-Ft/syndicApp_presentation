import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Play, X } from 'lucide-react';
import { BRAND_NAME, MOTION_EASE, SECTIONS } from '../config';
import { BrandLogo } from './BrandLogo';
import { Button } from './Button';
import { usePresentation } from './PresentationContext';

/**
 * Sticky translucent navigation bar.
 * Hides on scroll down, reappears on scroll up, and highlights the active section.
 */
export function Navbar({ activeSection }) {
  const { isPresenting, enterPresenterMode } = usePresentation();
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (isPresenting) return undefined;

    let lastY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);
      if (currentY < 80) {
        setVisible(true);
      } else if (currentY > lastY + 8) {
        setVisible(false);
        setMobileOpen(false);
      } else if (currentY < lastY - 8) {
        setVisible(true);
      }
      lastY = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isPresenting]);

  if (isPresenting) return null;

  const currentTheme =
    SECTIONS.find((s) => s.id === activeSection)?.theme || 'dark';
  const isLightSection = currentTheme === 'light' && scrolled;

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.header
      initial={false}
      animate={{ y: visible ? 0 : -100 }}
      transition={{ duration: 0.35, ease: MOTION_EASE }}
      className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 pt-3 pointer-events-none"
    >
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto mx-auto max-w-content rounded-2xl px-4 py-2.5 transition-colors duration-300 border backdrop-blur-md ${
          isLightSection
            ? 'bg-white/85 border-surface-border text-ink-primary shadow-light-card'
            : 'bg-navy-950/75 border-white/15 text-white shadow-glass-card'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hero');
            }}
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <BrandLogo size={34} />
            <span className="font-bold tracking-tight text-base sm:text-lg">
              {BRAND_NAME}
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-1 text-xs xl:text-sm font-medium">
            {SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    data-active={isActive}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(sec.id);
                    }}
                    className={`link-underline px-1.5 xl:px-2.5 py-1.5 rounded-lg transition-colors ${
                      isActive
                        ? isLightSection
                          ? 'text-navy-800 font-semibold'
                          : 'text-amberBrand-400 font-semibold'
                        : isLightSection
                          ? 'text-ink-secondary hover:text-ink-primary'
                          : 'text-navy-soft hover:text-white'
                    }`}
                  >
                    {sec.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="amber"
              onClick={() => enterPresenterMode(0)}
              className="!px-3.5 !py-2 !text-xs sm:!text-sm"
              title="Open slide-by-slide presenter mode (Shortcut: P)"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span className="hidden sm:inline">Present</span>
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`lg:hidden p-2 rounded-xl border transition-colors ${
                isLightSection
                  ? 'border-surface-border text-ink-primary hover:bg-slate-100'
                  : 'border-white/15 text-white hover:bg-white/10'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: MOTION_EASE }}
              className="lg:hidden overflow-hidden pt-3 pb-1 grid grid-cols-2 gap-1.5 border-t border-current/10 mt-2.5"
            >
              {SECTIONS.map((sec, idx) => {
                const isActive = activeSection === sec.id;
                return (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(sec.id);
                      }}
                      className={`block px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-amber-gradient text-navy-950 font-semibold'
                          : isLightSection
                            ? 'text-ink-secondary hover:bg-slate-100'
                            : 'text-navy-soft hover:bg-white/10'
                      }`}
                    >
                      {idx + 1}. {sec.label}
                    </a>
                  </li>
                );
              })}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
