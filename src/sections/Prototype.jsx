import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { BrowserMockup } from '../components/BrowserMockup';
import { Button } from '../components/Button';
import { CountUp } from '../components/CountUp';
import { GlassCard } from '../components/GlassCard';
import { Marquee } from '../components/Marquee';
import { Reveal } from '../components/Reveal';
import { SectionWrapper } from '../components/SectionWrapper';
import { CONTENT } from '../data/content';

/**
 * Section 7: Prototype (Dark)
 * Showcases the live full-stack prototype inside an interactive 3D-tilting browser frame.
 */
export function Prototype() {
  const { prototype } = CONTENT;
  const [demoNotice, setDemoNotice] = useState(false);

  const hasValidDemoUrl = prototype.demoLink.startsWith('http');

  return (
    <SectionWrapper id="prototype" theme="dark">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <Reveal className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-amberBrand-400">
            {prototype.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            {prototype.title}
          </h2>
          <p className="mt-3 text-base text-navy-soft">{prototype.subtitle}</p>
        </Reveal>

        <Reveal delay={0.12} className="shrink-0">
          {hasValidDemoUrl ? (
            <Button
              variant="amber"
              href={prototype.demoLink}
              target="_blank"
              className="px-6 py-3"
            >
              {prototype.demoButtonLabel}
              <ExternalLink className="w-4 h-4" />
            </Button>
          ) : (
            <div className="flex flex-col items-start lg:items-end gap-2">
              <Button
                variant="amber"
                onClick={() => setDemoNotice((prev) => !prev)}
                className="px-6 py-3"
              >
                {prototype.demoButtonLabel}
                <ExternalLink className="w-4 h-4" />
              </Button>
              {demoNotice && (
                <p className="text-xs text-amberBrand-400">
                  Update LINKS.demoUrl in src/config.js ({prototype.demoLink})
                </p>
              )}
            </div>
          )}
        </Reveal>
      </div>

      {/* Browser Mockup Carousel */}
      <Reveal delay={0.1} className="mb-8">
        <BrowserMockup
          screens={prototype.screens}
          appUrlDisplay={prototype.appUrlDisplay}
        />
      </Reveal>

      {/* Tech Stack Marquee */}
      <div className="mb-8">
        <Marquee items={prototype.techStack} />
      </div>

      {/* Demo Data Stat Cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-center">
          <span className="rounded-full bg-amber-400/15 border border-amber-400/35 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amberBrand-400">
            {prototype.statsLabel}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {prototype.stats.map((stat, idx) => (
            <Reveal key={stat.label} delay={0.08 * idx}>
              <GlassCard className="p-5 text-center">
                <p className="text-3xl sm:text-4xl font-extrabold text-amber-gradient">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-navy-soft">
                  {stat.label}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
