import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Globe, Mail, MessageCircleQuestion } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { Button } from '../components/Button';
import { GlassCard } from '../components/GlassCard';
import { Reveal } from '../components/Reveal';
import { SectionWrapper } from '../components/SectionWrapper';
import { BRAND_NAME } from '../config';
import { CONTENT } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Section 10: Conclusion and Q&A (Dark)
 * 3-sentence summary, CTA, contact info, and ambient glowing Q&A finale.
 */
export function Conclusion() {
  const { conclusion } = CONTENT;
  const reducedMotion = useReducedMotion();
  const [ctaNotice, setCtaNotice] = useState(false);

  const hasValidUrl = conclusion.ctaHref.startsWith('http');

  return (
    <SectionWrapper id="conclusion" theme="dark" className="pb-28">
      <div className="relative text-center max-w-4xl mx-auto">
        {/* Elegant ambient glow behind Q&A */}
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.22, 0.42, 0.22], scale: [0.96, 1.04, 0.96] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[220px] rounded-full bg-amberBrand-600/20 blur-3xl"
          />
        )}

        <Reveal>
          <span className="text-xs font-bold uppercase tracking-widest text-amberBrand-400">
            {conclusion.eyebrow}
          </span>
        </Reveal>

        {/* Three-sentence summary */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
          {conclusion.summary.map((item, idx) => (
            <Reveal key={item.label} delay={0.08 * idx}>
              <GlassCard className="p-5 h-full">
                <span className="text-xs font-bold uppercase tracking-wider text-amberBrand-400">
                  {item.label}
                </span>
                <p className="mt-2 text-sm sm:text-base text-white/95 leading-relaxed">
                  {item.text}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        {/* Big Thank You / Q&A Heading */}
        <Reveal delay={0.22} className="relative z-10 mt-12">
          <div className="inline-flex items-center justify-center gap-3 mb-4">
            <BrandLogo size={48} />
            <MessageCircleQuestion className="w-8 h-8 text-amberBrand-400" />
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
            {conclusion.title}
          </h2>
        </Reveal>

        {/* CTA and Contact Row */}
        <Reveal delay={0.3} className="relative z-10 mt-8 flex flex-col items-center gap-5">
          {hasValidUrl ? (
            <Button
              variant="amber"
              href={conclusion.ctaHref}
              target="_blank"
              className="px-7 py-3.5 text-base"
            >
              {conclusion.ctaLabel}
              <ExternalLink className="w-4 h-4" />
            </Button>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <Button
                variant="amber"
                onClick={() => setCtaNotice((prev) => !prev)}
                className="px-7 py-3.5 text-base"
              >
                {conclusion.ctaLabel}
                <ExternalLink className="w-4 h-4" />
              </Button>
              {ctaNotice && (
                <p className="text-xs text-amberBrand-400">
                  Update LINKS.demoUrl in src/config.js ({conclusion.ctaHref})
                </p>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-navy-soft">
            <a
              href={`mailto:${conclusion.contact.email}`}
              className="inline-flex items-center gap-2 glass-surface rounded-xl px-4 py-2 hover:text-white hover:border-amberBrand-400/50 transition-colors"
            >
              <Mail className="w-4 h-4 text-amberBrand-400" />
              <span>{conclusion.contact.email}</span>
            </a>
            {conclusion.contact.website.startsWith('http') ? (
              <a
                href={conclusion.contact.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 glass-surface rounded-xl px-4 py-2 hover:text-white hover:border-amberBrand-400/50 transition-colors"
              >
                <Globe className="w-4 h-4 text-amberBrand-400" />
                <span>{conclusion.contact.website}</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 glass-surface rounded-xl px-4 py-2">
                <Globe className="w-4 h-4 text-amberBrand-400" />
                <span>{conclusion.contact.website}</span>
              </span>
            )}
          </div>

          <p className="text-xs text-navy-muted mt-2">
            {BRAND_NAME} • {conclusion.closingCredits}
          </p>
        </Reveal>
      </div>
    </SectionWrapper>
  );
}
