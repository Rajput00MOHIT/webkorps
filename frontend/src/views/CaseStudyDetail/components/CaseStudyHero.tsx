'use client';

import React from 'react';
import Link from 'next/link';
import { CaseStudyData } from '../../../data/caseStudies/types';
import sfx from '../../../assets/case-studies/Safe-express.png';

import { Button } from '../../../components/Button/Button';
import './CaseStudyComponents.css';

interface CaseStudyHeroProps {
  data: CaseStudyData;
}

const getMetricIcon = (label: string, idx: number) => {
  const normalized = label.toLowerCase();
  if (normalized.includes('dispatch') || normalized.includes('fleet') || normalized.includes('turnaround') || idx === 0) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1887C9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
        <path d="M15 18H9" />
        <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14v10Z" />
        <circle cx="17" cy="18" r="2" />
        <circle cx="7" cy="18" r="2" />
      </svg>
    );
  }
  if (normalized.includes('latency') || normalized.includes('speed') || idx === 1) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1887C9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m13 2-2 2.5h3L11 8" />
        <circle cx="12" cy="14" r="8" />
        <polyline points="12 10 12 14 15 15" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1887C9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5V19A9 3 0 0 0 21 19V5" />
      <path d="M3 12A9 3 0 0 0 21 12" />
    </svg>
  );
};

export const CaseStudyHero: React.FC<CaseStudyHeroProps> = ({ data }) => {
  return (
    <section className="wk-cs-hero" aria-label="Case Study Hero">
      <div className="wk-cs-hero__container">
        {/* Breadcrumb Navigation */}
        <nav className="wk-cs-hero__breadcrumb" aria-label="Breadcrumb">
          <ol className="wk-cs-hero__breadcrumb-list">
            <li className="wk-cs-hero__breadcrumb-item">
              <Link href="/" className="wk-cs-hero__breadcrumb-link">
                Home
              </Link>
            </li>
            <li className="wk-cs-hero__breadcrumb-sep" aria-hidden="true">
              /
            </li>
            <li className="wk-cs-hero__breadcrumb-item">
              <Link href="/case-studies" className="wk-cs-hero__breadcrumb-link">
                Case Studies
              </Link>
            </li>
            <li className="wk-cs-hero__breadcrumb-sep" aria-hidden="true">
              /
            </li>
            <li className="wk-cs-hero__breadcrumb-item wk-cs-hero__breadcrumb-item--current" aria-current="page">
              {data.client}
            </li>
          </ol>
        </nav>

        {/* Split Hero Composition */}
        <div className="wk-cs-hero__split">
          {/* Left Column: Text & Outcomes */}
          <div className="wk-cs-hero__content">


            <h1 className="wk-cs-hero__title">{data.outcomeHeadline}</h1>

            <p className="wk-cs-hero__subtitle">{data.subtitle}</p>

            {/* Verified Headline Metrics */}
            {data.heroMetrics && data.heroMetrics.length > 0 && (
              <div className="wk-cs-hero__metrics-grid">
                {data.heroMetrics.map((metric, idx) => (
                  <div key={idx} className="wk-cs-hero__metric-card">
                    <div className="wk-cs-hero__metric-icon-wrap" aria-hidden="true">
                      {getMetricIcon(metric.label, idx)}
                    </div>
                    <span className="wk-cs-hero__metric-val">{metric.value}</span>
                    <span className="wk-cs-hero__metric-label">{metric.label}</span>
                    {metric.baseline && (
                      <span className="wk-cs-hero__metric-baseline">{metric.baseline}</span>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Hero CTAs */}
            <div className="wk-cs-hero__actions">
              <Button href="#case-study-inquiry" variant="primary" size="lg">
                Discuss a Similar Project
              </Button>
              <Button href="#results" variant="outline" size="lg">
                See the Results ↓
              </Button>
            </div>
          </div>

          {/* Right Column: Device Mockup Visual */}
          <div className="wk-cs-hero__visual-col">



            <img
              src={
                (typeof data.heroImage === 'string' && data.heroImage) ||
                (data.heroImage as any)?.src ||
                sfx.src
              }
              alt={data.heroImageAlt}
              className="wk-cs-hero__img"
              loading="eager"
              decoding="async"
            />


          </div>
        </div>
      </div>
    </section >
  );
};
