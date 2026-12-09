import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { CountUp } from './CountUp';

/**
 * Interactive 3D-tilting pricing card for Section 5 (Price tab).
 */
export function PricingCard({ plan }) {
  const reducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 8, rotateY: x * 8 });
  };

  return (
    <motion.article
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rotateX: 0, rotateY: 0 })}
      animate={reducedMotion ? undefined : { rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
      transition={{ type: 'spring', stiffness: 180, damping: 18 }}
      className={`relative rounded-2xl p-6 sm:p-7 transition-shadow duration-300 flex flex-col justify-between ${
        plan.popular
          ? 'bg-navy-hero text-white border-2 border-amberBrand-400 shadow-amber-glow'
          : 'light-card-surface text-ink-primary hover:shadow-light-card-hover'
      }`}
    >
      {plan.popular && (
        <span className="absolute -top-3.5 right-6 inline-flex items-center gap-1 rounded-full bg-amber-gradient px-3 py-1 text-xs font-bold text-navy-950 shadow-sm">
          <Sparkles className="w-3.5 h-3.5" />
          Most popular
        </span>
      )}

      <div>
        <h4 className="text-lg font-bold">{plan.name}</h4>
        <p
          className={`mt-1 text-sm ${
            plan.popular ? 'text-navy-soft' : 'text-ink-secondary'
          }`}
        >
          {plan.description}
        </p>

        <div className="mt-5 flex items-baseline gap-2">
          <span
            className={`text-4xl font-extrabold tracking-tight ${
              plan.popular ? 'text-amberBrand-400' : 'text-navy-800'
            }`}
          >
            <CountUp value={plan.price} duration={800} />
          </span>
          <span className="text-sm font-semibold">{plan.currency}</span>
          <span
            className={`text-xs ${
              plan.popular ? 'text-navy-soft' : 'text-ink-secondary'
            }`}
          >
            / {plan.period}
          </span>
        </div>

        <ul className="mt-6 space-y-2.5 text-sm">
          {plan.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2.5">
              <Check
                className={`w-4 h-4 mt-0.5 shrink-0 ${
                  plan.popular ? 'text-amberBrand-400' : 'text-emerald-600'
                }`}
              />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}
