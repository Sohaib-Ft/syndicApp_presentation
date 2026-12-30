import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, MapPin, Sparkles } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionWrapper } from '../components/SectionWrapper';
import { CONTENT } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

const INNOVATION_ICONS = {
  mapPin: MapPin,
  layers: Layers,
  sparkles: Sparkles,
};

function InnovationCard({ card, index }) {
  const reducedMotion = useReducedMotion();
  const [cursor, setCursor] = useState({ x: 0, y: 0, active: false });
  const Icon = INNOVATION_ICONS[card.icon] || Sparkles;

  const handleMouseMove = (e) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <Reveal delay={index * 0.08}>
      <motion.article
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setCursor((prev) => ({ ...prev, active: false }))}
        animate={
          reducedMotion
            ? undefined
            : { y: [0, index % 2 === 0 ? -6 : 6, 0] }
        }
        transition={{
          duration: 4.8 + index * 0.4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative overflow-hidden glass-surface rounded-2xl p-6 h-full shadow-glass-card border border-white/15 hover:border-amberBrand-400/45 transition-colors duration-300"
      >
        {/* Cursor-tracking radial glow */}
        {!reducedMotion && cursor.active && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
            style={{
              background: `radial-gradient(220px circle at ${cursor.x}px ${cursor.y}px, rgba(251, 191, 36, 0.16), transparent 70%)`,
            }}
          />
        )}

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="w-11 h-11 rounded-xl bg-amber-gradient flex items-center justify-center shadow-amber-glow">
              <Icon className="w-5 h-5 text-navy-950" />
            </div>
            <span
              className={`text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full ${
                card.badge === 'Planned'
                  ? 'bg-amber-400/20 text-amberBrand-400 border border-amber-400/35'
                  : 'bg-white/10 text-navy-soft border border-white/15'
              }`}
            >
              {card.badge}
            </span>
          </div>

          <h3 className="text-lg font-bold text-white">{card.title}</h3>
          <p className="mt-2 text-sm text-navy-soft leading-relaxed">
            {card.description}
          </p>
        </div>
      </motion.article>
    </Reveal>
  );
}

/**
 * Section 8: Innovation (Dark)
 * 3 floating glass cards with cursor-tracking radial gradients.
 */
export function Innovation() {
  const { innovation } = CONTENT;

  return (
    <SectionWrapper id="innovation" theme="dark">
      <Reveal className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-amberBrand-400">
          {innovation.eyebrow}
        </span>
        <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          {innovation.title}
        </h2>
        <p className="mt-3 text-base text-navy-soft">{innovation.subtitle}</p>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
        {innovation.cards.map((card, idx) => (
          <InnovationCard key={card.id} card={card} index={idx} />
        ))}
      </div>
    </SectionWrapper>
  );
}
