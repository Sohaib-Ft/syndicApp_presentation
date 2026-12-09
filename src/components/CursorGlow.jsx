import { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Subtle desktop-only amber radial gradient following the mouse cursor.
 */
export function CursorGlow() {
  const reducedMotion = useReducedMotion();
  const [pos, setPos] = useState({ x: -300, y: -300, visible: false });

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return undefined;
    // Skip on coarse/touch pointers
    if (window.matchMedia('(pointer: coarse)').matches) return undefined;

    let frameId;
    const handleMove = (e) => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        setPos({ x: e.clientX, y: e.clientY, visible: true });
      });
    };

    const handleLeave = () => {
      setPos((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion || !pos.visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden lg:block transition-opacity duration-300"
      style={{
        background: `radial-gradient(240px circle at ${pos.x}px ${pos.y}px, rgba(251, 191, 36, 0.08), transparent 72%)`,
      }}
    />
  );
}
