import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Building2 } from 'lucide-react';
import { usePresentation } from '../components/PresentationContext';
import { SectionWrapper } from '../components/SectionWrapper';
import { SECTIONS } from '../config';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Sommaire.css';

const TABLE_OF_CONTENTS_ITEMS = [
  {
    number: '01',
    id: 'intro',
    slideId: 'problem-solution',
    title: 'Introduction: Problem & Solution',
    hint: 'Why Moroccan buildings leave paper & WhatsApp behind',
  },
  {
    number: '02',
    id: 'logo',
    slideId: 'logo-slogan',
    title: 'Logo & Slogan',
    hint: 'Visual identity and "Simplify. Digitalize. Manage."',
  },
  {
    number: '03',
    id: 'swot',
    slideId: 'swot',
    title: 'SWOT Analysis',
    hint: 'Strengths, weaknesses, opportunities & threats',
  },
  {
    number: '04',
    id: 'marketing',
    slideId: 'marketing-mix',
    title: 'Marketing Mix',
    hint: 'Product, Price (MAD), Place & Promotion',
  },
  {
    number: '05',
    id: 'competitors',
    slideId: 'competitors',
    title: 'Competitors: Direct & Indirect',
    hint: 'Comparing SyndicApp, Syndic 212 & manual habits',
  },
  {
    number: '06',
    id: 'prototype',
    slideId: 'prototype',
    title: 'Prototype & Innovation',
    hint: 'Live full-stack screens & local Moroccan innovation',
  },
  {
    number: '07',
    id: 'recommendation',
    slideId: 'recommendation',
    title: 'Recommendation',
    hint: '5-step roadmap from December 2026 & risk reduction',
  },
];

const WINDOW_PANES = [0, 1, 2, 3, 4, 5];

/**
 * Interactive "Table of Contents" section styled as a 7-floor residential building.
 * Placed immediately after the Hero section.
 */
export function Sommaire() {
  const reducedMotion = useReducedMotion();
  const { isPresenting, goToSlide } = usePresentation();

  const buildingRef = useRef(null);
  const floorRefs = useRef([]);

  const [isVisible, setIsVisible] = useState(isPresenting || reducedMotion);
  const [activeId, setActiveId] = useState(TABLE_OF_CONTENTS_ITEMS[0].id);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  // 1. Progressive reveal when the Sommaire section enters the viewport
  useEffect(() => {
    if (isPresenting || reducedMotion) {
      setIsVisible(true);
      return undefined;
    }

    const node = buildingRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isPresenting, reducedMotion]);

  // 2. Highlight the active section during vertical scroll
  useEffect(() => {
    if (isPresenting) return undefined;

    const targets = TABLE_OF_CONTENTS_ITEMS.map((item) => ({
      id: item.id,
      el: document.getElementById(item.id),
    })).filter((entry) => Boolean(entry.el));

    if (!targets.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.05, 0.2, 0.45],
      }
    );

    targets.forEach(({ el }) => observer.observe(el));
    return () => observer.disconnect();
  }, [isPresenting]);

  const activeIdx = Math.max(
    0,
    TABLE_OF_CONTENTS_ITEMS.findIndex((item) => item.id === activeId)
  );
  const elevatorIndex = hoveredIdx !== null ? hoveredIdx : activeIdx;
  const currentFloor = TABLE_OF_CONTENTS_ITEMS[elevatorIndex];

  const handleNavigate = (event, item) => {
    event.preventDefault();

    if (isPresenting) {
      const slideIndex = SECTIONS.findIndex((sec) => sec.id === item.slideId);
      if (slideIndex >= 0) {
        goToSlide(slideIndex);
      }
      return;
    }

    setActiveId(item.id);
    const target = document.getElementById(item.id);
    if (target) {
      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const handleFloorKeyDown = (event, idx) => {
    if (isPresenting) return;
    const lastIdx = TABLE_OF_CONTENTS_ITEMS.length - 1;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = Math.min(idx + 1, lastIdx);
      floorRefs.current[next]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prev = Math.max(idx - 1, 0);
      floorRefs.current[prev]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      floorRefs.current[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      floorRefs.current[lastIdx]?.focus();
    }
  };

  return (
    <SectionWrapper id="sommaire" theme="light">
      <header className="sommaire-header">
        <span className="sommaire-eyebrow">01 / Presentation Agenda</span>
        <h2 className="sommaire-title">Table of Contents</h2>
        <p className="sommaire-subtitle">
          Explore our 7-floor residential building — each level leads to a key
          part of the SyndicApp pitch.
        </p>
      </header>

      <div
        ref={buildingRef}
        className={`sommaire-building ${
          isVisible ? 'sommaire-building--visible' : ''
        }`}
      >
        {/* Architectural Roof Crown */}
        <div className="sommaire-roof">
          <div className="sommaire-roof-brand">
            <span className="sommaire-beacon" aria-hidden="true" />
            <Building2 className="w-4 h-4 text-amberBrand-400" aria-hidden="true" />
            <span>SyndicApp Building • 7 Floors</span>
          </div>

          <div className="sommaire-roof-status" aria-live="polite">
            <span>Floor</span>
            <strong>{currentFloor.number} / 07</strong>
          </div>
        </div>

        {/* Tower Body: Glass Elevator Shaft + 7 Interactive Floors */}
        <div className="sommaire-tower">
          <div className="sommaire-shaft" aria-hidden="true">
            <div className="sommaire-shaft-rail" />
            <div
              className="sommaire-elevator-slot"
              style={{ transform: `translateY(${elevatorIndex * 100}%)` }}
            >
              <div className="sommaire-elevator-car">{currentFloor.number}</div>
            </div>
            {TABLE_OF_CONTENTS_ITEMS.map((item, idx) => (
              <span
                key={item.id}
                className={`sommaire-shaft-stop ${
                  idx === elevatorIndex ? 'sommaire-shaft-stop--active' : ''
                }`}
              />
            ))}
          </div>

          <nav aria-label="Table of Contents">
            <ol className="sommaire-floors">
              {TABLE_OF_CONTENTS_ITEMS.map((item, idx) => {
                const isActive = item.id === activeId;
                return (
                  <li
                    key={item.id}
                    className="sommaire-floor-item"
                    style={{ '--floor-index': idx }}
                  >
                    <a
                      ref={(el) => {
                        floorRefs.current[idx] = el;
                      }}
                      href={`#${item.id}`}
                      onClick={(e) => handleNavigate(e, item)}
                      onKeyDown={(e) => handleFloorKeyDown(e, idx)}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      onFocus={() => setHoveredIdx(idx)}
                      onBlur={() => setHoveredIdx(null)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`sommaire-floor ${
                        isActive ? 'sommaire-floor--active' : ''
                      }`}
                    >
                      <div className="sommaire-floor-left">
                        <div className="sommaire-windows" aria-hidden="true">
                          {WINDOW_PANES.map((pane) => (
                            <span key={pane} className="sommaire-window-pane" />
                          ))}
                        </div>
                        <span className="sommaire-floor-badge">
                          {item.number}
                        </span>
                      </div>

                      <div className="sommaire-floor-body">
                        <span className="sommaire-floor-name">
                          {idx + 1}. {item.title}
                        </span>
                        <span className="sommaire-floor-hint">{item.hint}</span>
                      </div>

                      <div className="sommaire-floor-right">
                        {isActive && (
                          <span className="sommaire-active-tag">Current</span>
                        )}
                        <span className="sommaire-arrow-pill" aria-hidden="true">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>

        {/* Ground Floor Lobby / Foundation */}
        <div className="sommaire-foundation">
          <span>Select any floor to jump directly to that section</span>
          <span className="sommaire-foundation-kbd">
            Keyboard:
            <kbd className="sommaire-kbd">↑</kbd>
            <kbd className="sommaire-kbd">↓</kbd>
            <kbd className="sommaire-kbd">Enter</kbd>
            <span className="mx-1 opacity-50">•</span>
            Slides:
            <kbd className="sommaire-kbd">P</kbd>
          </span>
        </div>
      </div>
    </SectionWrapper>
  );
}
