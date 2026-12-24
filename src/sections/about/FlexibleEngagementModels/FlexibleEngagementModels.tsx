'use client';

import React, { useState } from 'react';
import fixedCostImg from '../../../assets/about/engagement-models/fixed-cost.jpg';
import onHireImg from '../../../assets/about/engagement-models/on-hire.jpg';
import hourlyImg from '../../../assets/about/engagement-models/hourly.jpg';
import bucketHoursImg from '../../../assets/about/engagement-models/bucket-hours.jpg';
import discoveryPhaseImg from '../../../assets/about/engagement-models/discovery-phase.jpg';
import { getImgSrc } from '../../../utils/image';
import './FlexibleEngagementModels.css';

export interface EngagementModelItem {
  id: string;
  title: string;
  description: string;
  image: any;
  imageAlt: string;
}

export interface FlexibleEngagementModelsProps {
  title?: React.ReactNode;
  subtitle?: string;
  models?: EngagementModelItem[];
}

const ENGAGEMENT_MODELS: EngagementModelItem[] = [
  {
    id: 'fixed-cost',
    title: 'Fixed Cost',
    description:
      'Ideal for defined projects with clear requirements and predictable budgets.',
    image: fixedCostImg,
    imageAlt: '3D illustration of ascending growth bars and coin stacks representing Fixed Cost engagement',
  },
  {
    id: 'on-hire',
    title: 'On Hire',
    description:
      'Scale your engineering capacity with dedicated developers who integrate seamlessly into your workflows.',
    image: onHireImg,
    imageAlt: '3D illustration of connected engineering specialists representing On Hire engagement',
  },
  {
    id: 'hourly',
    title: 'Hourly',
    description:
      'Flexible pay-as-you-go engagement suited for evolving scopes, quick iterations, and ongoing enhancements.',
    image: hourlyImg,
    imageAlt: '3D illustration of a precision chronometer representing Hourly engagement',
  },
  {
    id: 'bucket-hours',
    title: 'Bucket Hours',
    description:
      'Pre-allocate a flexible pool of engineering hours to draw from whenever maintenance or new features arise.',
    image: bucketHoursImg,
    imageAlt: '3D illustration of stacked time blocks representing Bucket Hours engagement',
  },
  {
    id: 'discovery-phase',
    title: 'Discovery Phase',
    description:
      'Validate product feasibility, define technical architecture, and establish a clear roadmap before full development.',
    image: discoveryPhaseImg,
    imageAlt: '3D illustration of a magnifying prism over a blueprint grid representing Discovery Phase',
  },
];

export const FlexibleEngagementModels: React.FC<FlexibleEngagementModelsProps> = ({
  title = (
    <>
      <span className="wk-engagement-models__title-accent">Flexible</span> Engagement Models
    </>
  ),
  subtitle = 'Explore flexible engagement options that fit your goals and budget.',
  models = ENGAGEMENT_MODELS,
}) => {
  const [openId, setOpenId] = useState<string>(models[0]?.id || 'fixed-cost');

  const activeModel =
    models.find((m) => m.id === openId) || models[0];

  const handleSelect = (id: string) => {
    setOpenId(id);
  };

  return (
    <section
      id="flexible-engagement-models"
      className="wk-engagement-models"
      aria-labelledby="flexible-engagement-heading"
    >
      <div className="site-container wk-engagement-models__container">
        {/* Left-Aligned Section Header */}
        <div className="wk-engagement-models__header">
          <h2 id="flexible-engagement-heading" className="wk-engagement-models__title">
            {title}
          </h2>
          <p className="wk-engagement-models__subtitle">{subtitle}</p>
        </div>

        {/* Two-Column Split Layout */}
        <div className="wk-engagement-models__grid">
          {/* Left Column: Dynamic Visual Area */}
          <div className="wk-engagement-models__visual-col">
            <div className="wk-engagement-models__image-card">
              <img
                key={activeModel.id}
                src={getImgSrc(activeModel.image)}
                alt={activeModel.imageAlt}
                className="wk-engagement-models__image"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          {/* Right Column: Interactive 5-Item Accordion */}
          <div className="wk-engagement-models__accordion" role="list">
            {models.map((model) => {
              const isOpen = openId === model.id;
              const triggerId = `wk-em-trigger-${model.id}`;
              const panelId = `wk-em-panel-${model.id}`;

              return (
                <div
                  key={model.id}
                  role="listitem"
                  className={`wk-engagement-models__item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    id={triggerId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleSelect(model.id)}
                    className="wk-engagement-models__trigger"
                  >
                    <span className="wk-engagement-models__item-title">{model.title}</span>
                    <span className="wk-engagement-models__icon-box" aria-hidden="true">
                      {isOpen ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                      ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                      )}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="wk-engagement-models__panel"
                  >
                    <div className="wk-engagement-models__panel-inner">
                      <p className="wk-engagement-models__item-desc">{model.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
