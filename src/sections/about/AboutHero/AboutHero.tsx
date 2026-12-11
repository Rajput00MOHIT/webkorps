'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { HeroCursor } from './HeroCursor';
import { HeroBackground } from '../../../components/HeroBackground';
import './AboutHero.css';

export const AboutHero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingLinesRef = useRef<(HTMLSpanElement | null)[]>([]);
  const descriptionRef = useRef<HTMLParagraphElement>(null);

  // Reserved slot for the interactive toggle icon between "Turn" and "ing"
  const slotRef = useRef<HTMLSpanElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const svgOffRef = useRef<SVGSVGElement>(null);
  const svgOnRef = useRef<SVGSVGElement>(null);

  // Custom SVG cursor & start anchor
  const cursorWrapperRef = useRef<HTMLDivElement>(null);
  const cursorStartAnchorRef = useRef<HTMLSpanElement>(null);

  const [isOn, setIsOn] = useState<boolean>(false);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  // Compute cursor tip offsets from SVG viewBox (arrow tip is at 25.2, 18.8 in 69x73)
  const getCursorTipOffsets = useCallback((): { x: number; y: number } => {
    if (!cursorWrapperRef.current) return { x: 25, y: 19 };
    const svgEl = cursorWrapperRef.current.querySelector('svg');
    const width = svgEl ? svgEl.clientWidth || 56 : 56;
    const scale = width / 69;
    return {
      x: 25.2 * scale,
      y: 18.8 * scale,
    };
  }, []);

  // Window resize handler to maintain coordinate alignment
  const handleResize = useCallback(() => {
    if (!containerRef.current || !cursorWrapperRef.current || !cursorStartAnchorRef.current) return;
    if (!timelineRef.current?.isActive()) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const startRect = cursorStartAnchorRef.current.getBoundingClientRect();
      const startX = startRect.left - containerRect.left + 20;
      const startY = startRect.top - containerRect.top + startRect.height * 0.12;
      gsap.set(cursorWrapperRef.current, { x: startX, y: startY, opacity: 1 });
    }
  }, []);

  // Master GSAP micro-interaction sequence
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setIsOn(false);
      headingLinesRef.current.forEach((el) => {
        if (el) gsap.set(el, { opacity: 1, y: 0 });
      });
      if (descriptionRef.current) gsap.set(descriptionRef.current, { opacity: 1, y: 0 });
      if (toggleBtnRef.current) gsap.set(toggleBtnRef.current, { opacity: 1, scale: 1 });
      if (svgOffRef.current) gsap.set(svgOffRef.current, { opacity: 1 });
      if (svgOnRef.current) gsap.set(svgOnRef.current, { opacity: 0 });
      if (cursorWrapperRef.current && containerRef.current && cursorStartAnchorRef.current) {
        const containerRect = containerRef.current.getBoundingClientRect();
        const startRect = cursorStartAnchorRef.current.getBoundingClientRect();
        gsap.set(cursorWrapperRef.current, {
          x: startRect.left - containerRect.left + 20,
          y: startRect.top - containerRect.top + startRect.height * 0.12,
          opacity: 1,
        });
      }
      return;
    }

    const ctx = gsap.context(() => {
      const container = containerRef.current;
      const startEl = cursorStartAnchorRef.current;
      const toggleBtn = toggleBtnRef.current;
      const svgOff = svgOffRef.current;
      const svgOn = svgOnRef.current;
      const cursorEl = cursorWrapperRef.current;

      if (!container || !startEl || !toggleBtn || !svgOff || !svgOn || !cursorEl) {
        return;
      }

      const containerRect = container.getBoundingClientRect();
      const startRect = startEl.getBoundingClientRect();
      const toggleRect = toggleBtn.getBoundingClientRect();
      const tip = getCursorTipOffsets();

      // Resting cursor position to the right of "Business Growth"
      const startX = startRect.left - containerRect.left + 20;
      const startY = startRect.top - containerRect.top + startRect.height * 0.12;

      // Target position over the center of the toggle control
      const toggleTargetX = toggleRect.left - containerRect.left + toggleRect.width * 0.5 - tip.x;
      const toggleTargetY = toggleRect.top - containerRect.top + toggleRect.height * 0.5 - tip.y;

      // Clear arc waypoint to the right so cursor doesn't cut awkwardly across text
      const midX = Math.max(startX + 36, toggleTargetX + 180);
      const midY = startY - (startY - toggleTargetY) * 0.45;

      // Phase 1: Initial State
      headingLinesRef.current.forEach((el) => {
        if (el) gsap.set(el, { opacity: 0, y: 22 });
      });
      gsap.set(descriptionRef.current, { opacity: 0, y: 16 });
      gsap.set(toggleBtn, { opacity: 1, scale: 1 });
      gsap.set(svgOff, { opacity: 1 });
      gsap.set(svgOn, { opacity: 0 });
      gsap.set(cursorEl, { x: startX + 120, y: startY + 24, opacity: 0 });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      timelineRef.current = tl;

      // Entrance
      tl.to(headingLinesRef.current.filter(Boolean), {
        opacity: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.1,
      })
        .to(
          descriptionRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
          },
          '-=0.25'
        )
        .to(
          cursorEl,
          {
            x: startX,
            y: startY,
            opacity: 1,
            duration: 0.7,
            ease: 'power2.out',
          },
          '-=0.35'
        )
        // Brief idle hold
        .to({}, { duration: 0.4 })
        // Phase 2: Cursor travels to the toggle icon
        .to(cursorEl, {
          x: midX,
          y: midY,
          duration: 0.55,
          ease: 'power1.in',
        })
        .to(cursorEl, {
          x: toggleTargetX,
          y: toggleTargetY,
          duration: 0.65,
          ease: 'power1.out',
        })
        .to({}, { duration: 0.12 })
        // Phase 3: Cursor clicks the toggle switch
        .to(cursorEl, {
          y: toggleTargetY + 4,
          scale: 0.94,
          duration: 0.12,
          ease: 'power1.in',
        })
        .to(
          toggleBtn,
          {
            scale: 0.93,
            duration: 0.12,
            ease: 'power1.in',
          },
          '<'
        )
        .to(cursorEl, {
          y: toggleTargetY,
          scale: 1,
          duration: 0.14,
          ease: 'power1.out',
        })
        .to(
          toggleBtn,
          {
            scale: 1,
            duration: 0.25,
            ease: 'back.out(1.6)',
            onStart: () => setIsOn(true),
          },
          '<'
        )
        // Morph OFF SVG to ON SVG
        .to(svgOff, { opacity: 0, duration: 0.28, ease: 'power2.out' }, '<')
        .to(svgOn, { opacity: 1, duration: 0.28, ease: 'power2.out' }, '<')
        // Pause after switching ON
        .to({}, { duration: 0.35 })
        // Phase 4: Cursor returns to resting position on the right of "Business Growth"
        .to(cursorEl, {
          x: midX,
          y: midY,
          duration: 0.6,
          ease: 'power1.in',
        })
        .to(cursorEl, {
          x: startX,
          y: startY,
          duration: 0.6,
          ease: 'power1.out',
        })
        .set(cursorEl, { opacity: 1 });
    }, containerRef);

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      ctx.revert();
    };
  }, [getCursorTipOffsets, handleResize]);

  // Genuine user click handler (interactive & reversible)
  const handleUserToggleClick = () => {
    if (timelineRef.current && timelineRef.current.isActive()) {
      timelineRef.current.kill();
      if (toggleBtnRef.current) gsap.set(toggleBtnRef.current, { opacity: 1, scale: 1 });
    }

    const nextState = !isOn;
    setIsOn(nextState);

    if (svgOffRef.current && svgOnRef.current) {
      if (nextState) {
        gsap.to(svgOffRef.current, { opacity: 0, duration: 0.3, ease: 'power2.out' });
        gsap.to(svgOnRef.current, { opacity: 1, duration: 0.3, ease: 'power2.out' });
      } else {
        gsap.to(svgOffRef.current, { opacity: 1, duration: 0.3, ease: 'power2.out' });
        gsap.to(svgOnRef.current, { opacity: 0, duration: 0.3, ease: 'power2.out' });
      }
    }
  };

  return (
    <section className="wk-about-hero" aria-labelledby="about-hero-heading">
      {/* Background Architectural Grid Lines */}
      <HeroBackground />

      <div ref={containerRef} className="site-container wk-about-hero__container">
        {/* Main Heading */}
        <h1
          id="about-hero-heading"
          className="wk-about-hero__heading"
          aria-label="Turning Technology into Business Growth"
        >
          <span
            ref={(el) => {
              headingLinesRef.current[0] = el;
            }}
            className="wk-about-hero__line"
          >
            <span style={{ display: 'inline-flex', alignItems: 'center' }}>
              <span>Turn</span>
              <span
                ref={slotRef}
                className="wk-about-hero__slot"
                style={{ width: '1.85em', height: '0.78em', margin: '0 0.08em' }}
              >
                <button
                  ref={toggleBtnRef}
                  type="button"
                  onClick={handleUserToggleClick}
                  className="wk-about-hero__toggle"
                  aria-pressed={isOn}
                  aria-label="Toggle technology growth switch"
                >
                  {/* 1. OFF Toggle SVG */}
                  <svg
                    ref={svgOffRef}
                    xmlns="http://www.w3.org/2000/svg"
                    width="170"
                    height="68"
                    viewBox="0 0 170 68"
                    fill="none"
                    className="wk-about-hero__toggle-svg wk-about-hero__toggle-svg--off"
                    aria-hidden="true"
                  >
                    <rect x="2" width="168" height="65" rx="32.5" fill="url(#paint0_linear_2151_7867)" />
                    <g filter="url(#filter0_i_2151_7867)">
                      <rect x="33" y="13" width="127" height="40" rx="20" fill="white" />
                    </g>
                    <g filter="url(#filter1_d_2151_7867)">
                      <circle cx="32" cy="32" r="28" fill="white" />
                      <circle cx="31.5" cy="32.5" r="24.5" fill="#1A87C8" />
                    </g>
                    <defs>
                      <filter
                        id="filter0_i_2151_7867"
                        x="33"
                        y="13"
                        width="127"
                        height="44"
                        filterUnits="userSpaceOnUse"
                        colorInterpolationFilters="sRGB"
                      >
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                        <feColorMatrix
                          in="SourceAlpha"
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                          result="hardAlpha"
                        />
                        <feOffset dy="4" />
                        <feGaussianBlur stdDeviation="2" />
                        <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
                        <feColorMatrix
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                        />
                        <feBlend mode="normal" in2="shape" result="effect1_innerShadow_2151_7867" />
                      </filter>
                      <filter
                        id="filter1_d_2151_7867"
                        x="0"
                        y="4"
                        width="64"
                        height="64"
                        filterUnits="userSpaceOnUse"
                        colorInterpolationFilters="sRGB"
                      >
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feColorMatrix
                          in="SourceAlpha"
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                          result="hardAlpha"
                        />
                        <feOffset dy="4" />
                        <feGaussianBlur stdDeviation="2" />
                        <feComposite in2="hardAlpha" operator="out" />
                        <feColorMatrix
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                        />
                        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2151_7867" />
                        <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2151_7867" result="shape" />
                      </filter>
                      <linearGradient
                        id="paint0_linear_2151_7867"
                        x1="2"
                        y1="25.5"
                        x2="170"
                        y2="28.5"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#1887C9" />
                        <stop offset="1" stopColor="#E7F6FF" />
                      </linearGradient>
                    </defs>
                  </svg>

                  {/* 2. ON Toggle SVG */}
                  <svg
                    ref={svgOnRef}
                    xmlns="http://www.w3.org/2000/svg"
                    width="168"
                    height="68"
                    viewBox="0 0 168 68"
                    fill="none"
                    className="wk-about-hero__toggle-svg wk-about-hero__toggle-svg--on"
                    aria-hidden="true"
                  >
                    <rect width="168" height="65" rx="32.5" fill="url(#paint0_linear_2151_7873)" />
                    <g filter="url(#filter0_i_2151_7873)">
                      <rect x="11" y="12" width="127" height="40" rx="20" fill="white" />
                    </g>
                    <g filter="url(#filter1_d_2151_7873)">
                      <circle cx="130" cy="32" r="28" fill="white" />
                      <circle cx="129.5" cy="32.5" r="24.5" fill="#1A87C8" />
                    </g>
                    <defs>
                      <filter
                        id="filter0_i_2151_7873"
                        x="11"
                        y="12"
                        width="127"
                        height="44"
                        filterUnits="userSpaceOnUse"
                        colorInterpolationFilters="sRGB"
                      >
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                        <feColorMatrix
                          in="SourceAlpha"
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                          result="hardAlpha"
                        />
                        <feOffset dy="4" />
                        <feGaussianBlur stdDeviation="2" />
                        <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
                        <feColorMatrix
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                        />
                        <feBlend mode="normal" in2="shape" result="effect1_innerShadow_2151_7873" />
                      </filter>
                      <filter
                        id="filter1_d_2151_7873"
                        x="98"
                        y="4"
                        width="64"
                        height="64"
                        filterUnits="userSpaceOnUse"
                        colorInterpolationFilters="sRGB"
                      >
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feColorMatrix
                          in="SourceAlpha"
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                          result="hardAlpha"
                        />
                        <feOffset dy="4" />
                        <feGaussianBlur stdDeviation="2" />
                        <feComposite in2="hardAlpha" operator="out" />
                        <feColorMatrix
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                        />
                        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2151_7873" />
                        <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2151_7873" result="shape" />
                      </filter>
                      <linearGradient
                        id="paint0_linear_2151_7873"
                        x1="1.2514e-06"
                        y1="25.5"
                        x2="168"
                        y2="28.5"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#1887C9" />
                        <stop offset="1" stopColor="#E7F6FF" />
                      </linearGradient>
                    </defs>
                  </svg>
                </button>
              </span>
              <span style={{ marginRight: "10px" }}>ing</span>
            </span>{' '}
            Technology into
          </span>

          <span
            ref={(el) => {
              headingLinesRef.current[1] = el;
            }}
            className="wk-about-hero__line"
          >
            <span className="wk-about-hero__gradient-text">Business Growth</span>
            <span
              ref={cursorStartAnchorRef}
              className="wk-about-hero__cursor-anchor"
              aria-hidden="true"
            />
          </span>
        </h1>

        {/* Supporting Copy */}
        <p ref={descriptionRef} className="wk-about-hero__description">
          At Webkorps, we transform ideas into digital solutions that help businesses innovate,
          overcome challenges, and unlock new growth opportunities.
        </p>

        {/* GSAP-Controlled Custom SVG Cursor */}
        <div
          ref={cursorWrapperRef}
          className="wk-about-hero__animated-cursor"
          aria-hidden="true"
        >
          <HeroCursor className="wk-about-hero__cursor-svg" />
        </div>
      </div>
    </section>
  );
};
