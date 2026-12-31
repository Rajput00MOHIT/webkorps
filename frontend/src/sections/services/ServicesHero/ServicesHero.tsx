'use client';

import React from 'react';
import { HeroCursor } from '../../about/AboutHero/HeroCursor';
import { HeroBackground } from '../../../components/HeroBackground';
import { useHeroWordReveal } from '../../../hooks';
import './ServicesHero.css';

/**
 * Services Landing Page Hero Section
 * Source of Truth: Figma node 2222-10618 & service.pdf
 */
export const ServicesHero: React.FC = () => {
  const { heroRef, badgeRef, cursorWrapRef, cursorSvgRef, subtitleRef, addWordRef } =
    useHeroWordReveal();

  return (
    <section ref={heroRef} className="wk-services-hero" aria-labelledby="services-hero-heading">
      {/* Background Architectural Grid Lines (Exact About Hero Background) */}
      <HeroBackground />

      <div className="wk-services-hero__container">
        {/* Top Eyebrow Pill Badge */}
        <div ref={badgeRef} className="wk-services-hero__badge-wrapper">
          <span className="wk-services-hero__badge">Services</span>
        </div>

        {/* Centered Main 3-Line Heading */}
        <h1
          id="services-hero-heading"
          className="wk-services-hero__title"
          aria-label="Powering Your Business with Digital Solutions Built for Growth and Innovation"
        >
          <span className="wk-services-hero__title-line">
            <span ref={addWordRef} className="wk-services-hero__word">
              Powering
            </span>{' '}
            <span ref={addWordRef} className="wk-services-hero__word">
              Your
            </span>{' '}
            <span ref={addWordRef} className="wk-services-hero__word">
              Business
            </span>
            <span ref={cursorWrapRef} className="wk-services-hero__cursor-wrap" aria-hidden="true">
              <span ref={cursorSvgRef} className="wk-services-hero__cursor-anim">
                <HeroCursor className="wk-services-hero__cursor-svg" />
              </span>
            </span>
          </span>

          <span className="wk-services-hero__title-line">
            <span ref={addWordRef} className="wk-services-hero__word">
              with
            </span>{' '}
            <span ref={addWordRef} className="wk-services-hero__word">
              Digital
            </span>{' '}
            <span ref={addWordRef} className="wk-services-hero__word">
              Solutions
            </span>{' '}
            <span ref={addWordRef} className="wk-services-hero__word">
              Built
            </span>
          </span>

          <span className="wk-services-hero__title-line">
            <span ref={addWordRef} className="wk-services-hero__word">
              for
            </span>{' '}
            <span
              ref={addWordRef}
              className="wk-services-hero__word wk-services-hero__growth-word"
            >
              Gr
              <span className="wk-services-hero__growth-arrow-wrap" aria-hidden="true">
                <svg
                  viewBox="18.5 16 39 39"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="wk-services-hero__growth-svg"
                >
                  <circle cx="38.1211" cy="35.8788" r="18.5" fill="white" />
                  <path
                    d="M45.2022 28.2199C45.0986 27.4528 44.3927 26.915 43.6256 27.0187L31.1256 28.7078C30.3586 28.8115 29.8208 29.5174 29.9244 30.2844C30.0281 31.0515 30.7339 31.5893 31.501 31.4856L42.6121 29.9841L44.1136 41.0953C44.2173 41.8623 44.9231 42.4001 45.6902 42.2965C46.4573 42.1928 46.9951 41.4869 46.8914 40.7199L45.2022 28.2199ZM32.4287 43.3499L33.5435 44.1992L44.9281 29.2569L43.8133 28.4075L42.6985 27.5582L31.3139 42.5005L32.4287 43.3499Z"
                    fill="#1A87C8"
                  />
                </svg>
              </span>
              wth
            </span>{' '}
            <span ref={addWordRef} className="wk-services-hero__word">
              and
            </span>{' '}
            <span ref={addWordRef} className="wk-services-hero__word">
              Innovation
            </span>
          </span>
        </h1>

        {/* Supporting Copy */}
        <p ref={subtitleRef} className="wk-services-hero__subtitle">
          We design bespoke technology and artificial intelligence solutions that improve business
          processes, elevate the customer journey, and support further digital development.
        </p>
      </div>
    </section>
  );
};
