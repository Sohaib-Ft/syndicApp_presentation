import { useState } from 'react';
import { AlertTriangle, Flame, ShieldCheck, TrendingUp } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionWrapper } from '../components/SectionWrapper';
import { SwotCard } from '../components/SwotCard';
import { CONTENT } from '../data/content';

const SWOT_META = {
  strengths: { icon: ShieldCheck, direction: { x: -32, y: -24 } },
  weaknesses: { icon: AlertTriangle, direction: { x: 32, y: -24 } },
  opportunities: { icon: TrendingUp, direction: { x: -32, y: 24 } },
  threats: { icon: Flame, direction: { x: 32, y: 24 } },
};

/**
 * Section 4: SWOT Analysis (Dark)
 * 2x2 grid of glass cards with directional entrances and sibling-dimming hover focus.
 */
export function Swot() {
  const { swot } = CONTENT;
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <SectionWrapper id="swot" theme="dark">
      <Reveal className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-amberBrand-400">
          {swot.eyebrow}
        </span>
        <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          {swot.title}
        </h2>
        <p className="mt-3 text-base text-navy-soft">{swot.subtitle}</p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
        {swot.quadrants.map((quadrant, idx) => {
          const meta = SWOT_META[quadrant.id] || SWOT_META.strengths;
          return (
            <SwotCard
              key={quadrant.id}
              quadrant={quadrant}
              icon={meta.icon}
              direction={meta.direction}
              delay={idx * 0.08}
              isDimmed={hoveredId !== null && hoveredId !== quadrant.id}
              isHighlighted={hoveredId === quadrant.id}
              onHoverStart={() => setHoveredId(quadrant.id)}
              onHoverEnd={() => setHoveredId(null)}
            />
          );
        })}
      </div>
    </SectionWrapper>
  );
}
