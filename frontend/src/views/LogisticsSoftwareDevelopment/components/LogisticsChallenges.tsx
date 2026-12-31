'use client';

import React, { useState } from 'react';
import './LogisticsChallenges.css';

export interface ChallengeItem {
  id?: string;
  number: string;
  title: string;
  problem?: string;
  description?: string;
  impact: string;
}

const LOGISTICS_CHALLENGES: ChallengeItem[] = [
  {
    id: 'fragmented-visibility',
    number: '01',
    title: 'Fragmented Tracking & Blindspots',
    problem:
      'Shipments cross multiple carriers and borders while visibility relies on delayed spreadsheets and disconnected portals.',
    impact: '32% increase in late-delivery escalations and SLA penalties',
  },
  {
    id: 'manual-dispatch',
    number: '02',
    title: 'Manual Dispatch & Routing Delays',
    problem:
      'Planners assign vehicles and build routes manually without live traffic, capacity, or fuel optimization signals.',
    impact: '18-24% wasted fleet mileage and excessive empty backhauls',
  },
  {
    id: 'inventory-desync',
    number: '03',
    title: 'Warehouse & Inventory Desync',
    problem:
      'Inventory systems fail to reflect real-time dock receipts, staging, and order allocations across regional hubs.',
    impact: 'Frequent overselling, stockouts, and costly expedited freight',
  },
  {
    id: 'billing-errors',
    number: '04',
    title: 'Carrier Invoicing & Reconciliation Errors',
    problem:
      'Freight bills, detention fees, and accessorial charges are audited manually weeks after delivery.',
    impact: '4-7% freight billing leakage and delayed financial close',
  },
  {
    id: 'disconnected-legacy',
    number: '05',
    title: 'Disconnected Legacy Systems',
    problem:
      'Core ERP, WMS, and TMS tools operate in silos, forcing staff to re-key manifests and shipment milestones.',
    impact: '15+ hours/week lost per coordinator to manual data entry',
  },
];

export interface LogisticsChallengesProps {
  id?: string;
  title?: React.ReactNode;
  subtitle?: string;
  items?: ChallengeItem[];
}

export const LogisticsChallenges: React.FC<LogisticsChallengesProps> = ({
  id = 'logistics-challenges',
  title = (
    <>
      Why Logistics Operations{' '}
      <span className="wk-logistics-ch__title-accent">Become Difficult to Manage</span>
    </>
  ),
  subtitle = 'As freight volumes grow and carrier networks expand, legacy spreadsheets and disconnected software tools break down—creating blindspots, delays, and runaway operational expenses.',
  items = LOGISTICS_CHALLENGES,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id={id}
      className="wk-logistics-ch"
      aria-label="Industry Operational Challenges"
    >
      <div className="wk-logistics-ch__container">
        {/* Editorial Two-Column Split Layout (Natural document flow + sticky left column) */}
        <div className="wk-logistics-ch__layout">
          {/* Left Column: Sticky Contextual Brief */}
          <div className="wk-logistics-ch__left">
            <h2 className="wk-logistics-ch__title">{title}</h2>
            <p className="wk-logistics-ch__subtitle">{subtitle}</p>
          </div>

          {/* Right Column: Natural Scrolling Challenge Cards */}
          <div className="wk-logistics-ch__right">
            <div className="wk-logistics-ch__viewport">
              <div className="wk-logistics-ch__track">
                {items.map((item) => {
                  const itemId = item.id || item.number;
                  const isHovered = hoveredId === itemId;
                  return (
                    <div
                      key={itemId}
                      className={`wk-logistics-ch__row ${isHovered ? 'is-hovered' : ''}`}
                      onMouseEnter={() => setHoveredId(itemId)}
                      onMouseLeave={() => setHoveredId(null)}
                    >
                      <div className="wk-logistics-ch__row-num">{item.number}</div>
                      <div className="wk-logistics-ch__row-body">
                        <h3 className="wk-logistics-ch__row-title">{item.title}</h3>
                        <p className="wk-logistics-ch__row-desc">{item.problem || item.description}</p>
                        <div className="wk-logistics-ch__impact-line">
                          <span className="wk-logistics-ch__impact-label">Impact:</span>
                          <span className="wk-logistics-ch__impact-text">{item.impact}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
