/**
 * Glassmorphic surface card designed for dark navy sections.
 */
export function GlassCard({ children, className = '', hover = true, ...props }) {
  return (
    <div
      className={`glass-surface rounded-2xl shadow-glass-card transition-all duration-300 ${
        hover ? 'hover:bg-white/[0.1] hover:border-white/25 hover:-translate-y-1' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
