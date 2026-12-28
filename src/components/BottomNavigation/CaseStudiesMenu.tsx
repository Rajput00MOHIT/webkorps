'use client';

import React from 'react';
import Link from 'next/link';
import { CASE_STUDIES_NAV_DATA } from './navigationData';

interface CaseStudiesMenuProps {
  onItemClick?: () => void;
}

export const CaseStudiesMenu: React.FC<CaseStudiesMenuProps> = ({ onItemClick }) => {
  return (
    <div className="wk-mega-menu__generic">
      <div className="wk-mega-menu__generic-grid wk-mega-menu__generic-grid--2col">
        {CASE_STUDIES_NAV_DATA.map((study, idx) => (
          <Link
            key={study.id}
            href={study.href || '/case-studies'}
            className="wk-mega-menu__item wk-mega-menu__item--card"
            onClick={onItemClick}
            style={{ '--item-stagger': `${idx * 40}ms` } as React.CSSProperties}
          >
            <div className="wk-mega-menu__item-content">
              <div className="wk-mega-menu__insight-meta">
                <span className="wk-mega-menu__category-tag">{study.category}</span>
                <span className="wk-mega-menu__read-time" style={{ color: '#0066FF', fontWeight: 600 }}>
                  {study.client}
                </span>
              </div>
              <span className="wk-mega-menu__item-title">{study.title}</span>
              <p className="wk-mega-menu__item-desc">{study.description}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="wk-mega-menu__footer">
        <Link
          href="/case-studies"
          className="wk-mega-menu__view-all-btn"
          onClick={onItemClick}
          aria-label="Explore all case studies"
        >
          <span>Explore All Case Studies</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M5.25 3.5L8.75 7L5.25 10.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
};
