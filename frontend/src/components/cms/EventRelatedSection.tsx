'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { CmsEvent, EventRelatedSolutionItem } from '@/lib/cms/types';
import './EventRelatedSection.css';

interface EventRelatedSectionProps {
  event: CmsEvent;
  isPreview?: boolean;
}

function resolveSolutionImage(sol: EventRelatedSolutionItem): string {
  const withImg = sol as EventRelatedSolutionItem & { imageUrl?: string };
  if (withImg.imageUrl) return withImg.imageUrl;
  const lower = sol.title.toLowerCase();
  if (lower.includes('health')) return '/images/events/healthcare.png';
  if (lower.includes('bank') || lower.includes('finance') || lower.includes('fintech')) {
    return '/images/events/banking.png';
  }
  return '/images/events/healthcare.png';
}

export function EventRelatedSection({ event, isPreview = false }: EventRelatedSectionProps) {
  const items = event.relatedSolutions || [];
  if (items.length === 0) return null;

  return (
    <section className="wk-evt-rel-section">
      <div className="wk-evt-rel-inner">
        <div className="wk-evt-rel-header">
          <div>
            <h2 className="wk-evt-rel-heading">
              What We&apos;re{' '}
              <span className="wk-evt-rel-heading-blue">Showcasing at MWC</span>
            </h2>
            <p className="wk-evt-rel-subtitle">
              Explore our latest technologies and digital solutions shaping the future of connected businesses.
            </p>
          </div>

          <Link
            href={isPreview ? '#' : '/industries'}
            onClick={(e) => isPreview && e.preventDefault()}
            className="wk-evt-rel-header-cta"
          >
            <span>Know more</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="wk-evt-rel-grid">
          {items.map((sol) => {
            const imgUrl = resolveSolutionImage(sol);
            return (
              <div key={sol.id} className="wk-evt-rel-card">
                <div className="wk-evt-rel-img-wrap">
                  <img src={imgUrl} alt={sol.title} />
                </div>
                <div className="wk-evt-rel-card-body">
                  <h3 className="wk-evt-rel-card-title">{sol.title}</h3>
                  <p className="wk-evt-rel-card-desc">{sol.description}</p>
                  <div className="wk-evt-rel-card-cta-wrap">
                    <Link
                      href={isPreview ? '#' : sol.href || '/industries'}
                      onClick={(e) => isPreview && e.preventDefault()}
                      className="wk-evt-rel-card-cta"
                    >
                      <span>Know More</span>
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
