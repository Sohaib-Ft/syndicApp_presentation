import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  FileWarning,
  FolderArchive,
  MessageSquareWarning,
  Receipt,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { usePresentation } from '../components/PresentationContext';
import { Reveal } from '../components/Reveal';
import { SectionWrapper } from '../components/SectionWrapper';
import { MOTION_EASE } from '../config';
import { CONTENT } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const PROBLEM_ICONS = [FileWarning, AlertCircle, MessageSquareWarning, Receipt];
const SOLUTION_ICONS = [Wallet, ShieldCheck, CheckCircle2, FolderArchive];

const CHAOS_OFFSETS = [
  { rotate: -5, x: -16, y: 18 },
  { rotate: 4.5, x: 14, y: -12 },
  { rotate: -3.5, x: 18, y: 14 },
  { rotate: 5, x: -12, y: -14 },
];

/**
 * Section 2: Problem -> Solution (Light)
 * Left messy problem cards snap from scattered/rotated chaos into order on scroll.
 */
export function ProblemSolution() {
  const { problemSolution } = CONTENT;
  const reducedMotion = useReducedMotion();
  const { isPresenting } = usePresentation();
  const problemGridRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || isPresenting) return undefined;
    const container = problemGridRef.current;
    if (!container) return undefined;

    const cards = container.querySelectorAll('[data-chaos-card]');
    const ctx = gsap.context(() => {
      cards.forEach((card, i) => {
        const offset = CHAOS_OFFSETS[i % CHAOS_OFFSETS.length];
        gsap.fromTo(
          card,
          {
            rotation: offset.rotate,
            x: offset.x,
            y: offset.y,
            opacity: 0.72,
          },
          {
            rotation: 0,
            x: 0,
            y: 0,
            opacity: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: container,
              start: 'top 82%',
              end: 'top 38%',
              scrub: 0.7,
            },
          }
        );
      });
    }, problemGridRef);

    return () => ctx.revert();
  }, [reducedMotion, isPresenting]);

  return (
    <SectionWrapper id="problem-solution" theme="light">
      <div id="intro" className="scroll-mt-24">
      <div className="max-w-3xl mb-12">
        <Reveal>
          <span className="text-xs font-bold uppercase tracking-widest text-amberBrand-600">
            {problemSolution.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink-primary">
            {problemSolution.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-ink-secondary leading-relaxed">
            {problemSolution.hook}
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-start">
        {/* Left: The Problem (Chaos -> Order) */}
        <div className="rounded-2xl bg-rose-50/60 border border-rose-200/80 p-6 sm:p-7">
          <div className="flex items-center justify-between mb-5">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-rose-700">
                {problemSolution.problem.title}
              </span>
              <p className="text-sm text-ink-secondary">
                {problemSolution.problem.subtitle}
              </p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-rose-100 text-rose-800">
              Manual chaos
            </span>
          </div>

          <div ref={problemGridRef} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {problemSolution.problem.items.map((item, idx) => {
              const Icon = PROBLEM_ICONS[idx % PROBLEM_ICONS.length];
              const chaos = CHAOS_OFFSETS[idx % CHAOS_OFFSETS.length];

              return (
                <motion.div
                  key={item.id}
                  data-chaos-card
                  initial={
                    isPresenting && !reducedMotion
                      ? { rotate: chaos.rotate, x: chaos.x, y: chaos.y, opacity: 0 }
                      : false
                  }
                  animate={
                    isPresenting
                      ? { rotate: 0, x: 0, y: 0, opacity: 1 }
                      : undefined
                  }
                  transition={{ duration: 0.65, delay: idx * 0.08, ease: MOTION_EASE }}
                  className="rounded-2xl bg-white border border-rose-200/90 p-4 shadow-light-card"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-ink-primary">{item.title}</h3>
                  <p className="mt-1 text-xs text-ink-secondary leading-relaxed">
                    {item.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right: The Solution (Navy + Amber) */}
        <div className="rounded-2xl bg-white border border-surface-border p-6 sm:p-7 shadow-light-card">
          <div className="flex items-center justify-between mb-5">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-navy-800">
                {problemSolution.solution.title}
              </span>
              <p className="text-sm text-ink-secondary">
                {problemSolution.solution.subtitle}
              </p>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-gradient text-navy-950">
              All-in-one
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {problemSolution.solution.items.map((item, idx) => {
              const Icon = SOLUTION_ICONS[idx % SOLUTION_ICONS.length];
              return (
                <Reveal key={item.id} delay={0.1 + idx * 0.08}>
                  <div className="h-full rounded-2xl bg-surface-light border border-surface-border p-4 hover:border-navy-700/35 hover:shadow-light-card transition-all duration-300">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-navy-800 text-white flex items-center justify-center">
                        <Icon className="w-4 h-4 text-amberBrand-400" />
                      </div>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="font-bold text-sm text-ink-primary">{item.title}</h3>
                    <p className="mt-1 text-xs text-ink-secondary leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
      </div>
    </SectionWrapper>
  );
}
