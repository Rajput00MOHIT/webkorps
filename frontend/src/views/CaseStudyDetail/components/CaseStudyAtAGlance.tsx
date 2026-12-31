'use client';

import React from 'react';
import { CaseStudyData } from '../../../data/caseStudies/types';
import './CaseStudyComponents.css';

interface CaseStudyAtAGlanceProps {
  data: CaseStudyData;
}

const getGlanceIcon = (label: string) => {
  const l = label.toLowerCase();
  if (l.includes('industry') || l.includes('sector')) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1887C9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
        <path d="M9 22v-4h6v4" />
        <path d="M8 6h.01" /><path d="M16 6h.01" /><path d="M12 6h.01" /><path d="M12 10h.01" /><path d="M12 14h.01" /><path d="M16 10h.01" /><path d="M16 14h.01" /><path d="M8 10h.01" /><path d="M8 14h.01" />
      </svg>
    );
  }
  if (l.includes('client') || l.includes('customer')) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1887C9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
        <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
        <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
        <path d="M10 6h4" /><path d="M10 10h4" /><path d="M10 14h4" /><path d="M10 18h4" />
      </svg>
    );
  }
  if (l.includes('region') || l.includes('network') || l.includes('scale') || l.includes('location')) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1887C9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
        <path d="M2 12h20" />
      </svg>
    );
  }
  if (l.includes('service') || l.includes('scope') || l.includes('deliver')) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1887C9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
        <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
        <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
      </svg>
    );
  }
  if (l.includes('model') || l.includes('engagement') || l.includes('team') || l.includes('squad')) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1887C9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }
  if (l.includes('duration') || l.includes('time') || l.includes('timeline')) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1887C9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1887C9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );
};

export const CaseStudyAtAGlance: React.FC<CaseStudyAtAGlanceProps> = ({ data }) => {
  if (!data.atAGlance || data.atAGlance.length === 0) return null;

  // Extract special items for optimized executive presentation
  const statusItem = data.atAGlance.find((item) =>
    item.label.toLowerCase().includes('status')
  );

  const techStackItem = data.atAGlance.find((item) =>
    item.label.toLowerCase().includes('tech') || item.label.toLowerCase().includes('stack')
  );

  // Remaining structured parameters
  const gridItems = data.atAGlance.filter(
    (item) => item !== statusItem && item !== techStackItem
  );

  // Parse tech stack pills
  const techPills = techStackItem
    ? techStackItem.value
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  return (
    <section className="wk-cs-glance" aria-label="Project at a Glance">
      <div className="wk-cs-glance__container">
        <div className="wk-cs-glance__card">
          {/* Card Top Header */}
          <div className="wk-cs-glance__header">
            <div className="wk-cs-glance__header-left">
              <span className="wk-cs-section-eyebrow">PROJECT AT A GLANCE</span>
              <h2 className="wk-cs-glance__title">Executive Delivery Snapshot</h2>
            </div>

            {statusItem && (
              <div className="wk-cs-glance__status-badge" role="status" aria-label={`Project Status: ${statusItem.value}`}>
                <span className="wk-cs-glance__status-dot" aria-hidden="true" />
                <span className="wk-cs-glance__status-label">{statusItem.value}</span>
              </div>
            )}
          </div>

          {/* Quick Result Highlight Strip */}
          {data.heroMetrics && data.heroMetrics.length > 0 && (
            <div className="wk-cs-glance__result-strip">
              <div className="wk-cs-glance__result-tag">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>
                </svg>
                <span>VERIFIED IMPACT</span>
              </div>
              <div className="wk-cs-glance__result-items">
                {data.heroMetrics.map((m, i) => (
                  <div key={i} className="wk-cs-glance__result-item">
                    <strong className="wk-cs-glance__result-val">{m.value}</strong>
                    <span className="wk-cs-glance__result-desc">{m.label}</span>
                    {i < (data.heroMetrics?.length ?? 0) - 1 && (
                      <span className="wk-cs-glance__result-sep" aria-hidden="true">•</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Core Parameters Bento Grid */}
          <div className="wk-cs-glance__grid">
            {gridItems.map((item, idx) => (
              <div key={idx} className="wk-cs-glance__item-card">
                <div className="wk-cs-glance__item-icon-box" aria-hidden="true">
                  {getGlanceIcon(item.label)}
                </div>
                <div className="wk-cs-glance__item-content">
                  <span className="wk-cs-glance__item-label">{item.label}</span>
                  <span className="wk-cs-glance__item-val">{item.value}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Modern Tech Stack Tag Row */}
          {techPills.length > 0 && (
            <div className="wk-cs-glance__tech-bar">
              <div className="wk-cs-glance__tech-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1887C9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
                <span>CORE TECH STACK</span>
              </div>
              <div className="wk-cs-glance__tech-pills">
                {techPills.map((tech, idx) => (
                  <span key={idx} className="wk-cs-glance__tech-chip">
                    <span className="wk-cs-glance__tech-chip-dot" aria-hidden="true" />
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export const CaseStudyInShort: React.FC<{ inShort: string; client: string }> = ({
  inShort,
  client,
}) => {
  if (!inShort) return null;

  return (
    <section className="wk-cs-in-short" aria-label={`Project Summary - ${client}`}>
      <div className="wk-cs-in-short__container">
        <div className="wk-cs-in-short__badge">EXECUTIVE SUMMARY</div>
        <p className="wk-cs-in-short__text">{inShort}</p>
      </div>
    </section>
  );
};
