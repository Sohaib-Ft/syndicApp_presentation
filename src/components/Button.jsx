import { MOTION_EASE } from '../config';

const VARIANTS = {
  primary:
    'bg-navy-btn-gradient text-white shadow-navy-btn hover:shadow-lg border border-white/10',
  amber:
    'bg-amber-gradient text-navy-950 font-semibold shadow-amber-glow hover:brightness-105',
  glass:
    'glass-surface text-white hover:bg-white/15 border border-white/20',
  outlineLight:
    'bg-white text-navy-800 border border-surface-border hover:border-navy-700/40 shadow-light-card',
};

/**
 * Reusable button/link component with lift + shine sweep micro-interaction.
 */
export function Button({
  children,
  variant = 'primary',
  href,
  target,
  rel,
  onClick,
  type = 'button',
  className = '',
  ...props
}) {
  const base =
    'btn-shine inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm sm:text-base font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer select-none';
  const classes = `${base} ${VARIANTS[variant] || VARIANTS.primary} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
        className={classes}
        style={{ transitionTimingFunction: `cubic-bezier(${MOTION_EASE.join(',')})` }}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      style={{ transitionTimingFunction: `cubic-bezier(${MOTION_EASE.join(',')})` }}
      {...props}
    >
      {children}
    </button>
  );
}
