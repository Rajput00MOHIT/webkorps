'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar, MapPin, ArrowUpRight, AlertTriangle } from 'lucide-react';
import type { CmsEvent } from '@/lib/cms/types';
import { EventHero } from './EventHero';
import { EventIntroSection } from './EventIntroSection';
import { EventHighlightsSection } from './EventHighlightsSection';
import { EventShowcasingSection } from './EventShowcasingSection';
import { EventCtaBannerSection } from './EventCtaBannerSection';
import { EventRelatedSection } from './EventRelatedSection';
import {
  EventCredibilitySection,
  EventMeetUsSection,
  EventRecognitionsSection,
} from './EventTrustSections';
import { BrandTrustStrip } from '@/sections/about/BrandTrustStrip/BrandTrustStrip';
import { ClientTestimonials } from '@/sections/about/ClientTestimonials/ClientTestimonials';
import { NeedPartnerCallout } from '@/sections/home/NeedPartnerCallout/NeedPartnerCallout';
import './EventPageView.css';

function formatDateRange(start?: string, end?: string): string {
  if (!start) return 'Dates TBA';
  const fmt = (d: string) => {
    const dt = new Date(`${d}T00:00:00`);
    return isNaN(dt.getTime())
      ? d
      : dt.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
  };
  if (!end || end === start) return fmt(start);
  return `${fmt(start)} – ${fmt(end)}`;
}

function getLifecycleBadge(event: CmsEvent): string {
  if (event.status === 'CANCELLED') return 'Cancelled Event';
  const today = new Date().toISOString().slice(0, 10);
  if (event.endDate && event.endDate < today) return 'Past Event';
  if (event.startDate && event.startDate <= today && (!event.endDate || event.endDate >= today)) {
    return 'Ongoing Event';
  }
  return 'Upcoming Event';
}

const RECOGNITION_BADGES = [
  'ISO 9001:2015 & ISO 27001 Certified',
  '10+ Years of Proven Expertise',
  'Team of 250+ Skilled Professionals',
  '500+ Successful Projects Delivered',
  'Global Reach, Local Understanding',
  'Recognized by Leading Industry Platforms',
  'Serving Startups, SMBs & Enterprises Alike',
  'Built on Innovation, Reliability & Client Success',
];

export function EventPageView({
  event,
  allEvents = [],
  isPreview = false,
  editableIntro = false,
  selectedIntroTarget = null,
  onSelectIntroTarget,
}: {
  event: CmsEvent;
  allEvents?: CmsEvent[];
  isPreview?: boolean;
  editableIntro?: boolean;
  selectedIntroTarget?: string | null;
  onSelectIntroTarget?: (target: string) => void;
}) {
  const sections = (event.sections && event.sections.length > 0
    ? event.sections
    : [
      { key: 'hero', label: 'Hero', visible: true },
      { key: 'intro', label: 'Intro', visible: true },
      { key: 'about', label: 'About', visible: true },
      { key: 'highlights', label: 'Highlights', visible: true },
      { key: 'showcasing', label: 'Showcasing', visible: true },
      { key: 'cta_banner', label: 'CTA Banner', visible: true },
      { key: 'related', label: 'Related', visible: true },
      { key: 'meet_us', label: 'Meet Us', visible: true },
      { key: 'credibility', label: 'Credibility', visible: true },
      { key: 'recognitions', label: 'Recognitions', visible: true },
      { key: 'testimonials', label: 'Testimonials', visible: true },
    ]
  ).filter((s) => s.visible);

  const ctaHref = isPreview ? '#' : event.ctaUrl || '/contact-us';
  const ctaTarget = !isPreview && event.ctaNewTab ? '_blank' : undefined;
  const ctaRel = !isPreview && event.ctaNewTab ? 'noopener noreferrer' : undefined;

  const renderSection = (key: string) => {
    switch (key) {
      case 'hero':
        return <EventHero key="hero" event={event} />;

      case 'intro':
        return (
          <EventIntroSection
            key="intro"
            event={event}
            configOverride={event.introConfig}
            targetPrefix="intro"
            isPreview={isPreview}
            editable={editableIntro}
            selectedTarget={selectedIntroTarget}
            onSelectTarget={onSelectIntroTarget}
          />
        );

      case 'about':
        return (
          <EventIntroSection
            key="about"
            event={event}
            configOverride={event.aboutConfig}
            targetPrefix="about"
            isPreview={isPreview}
            editable={editableIntro}
            selectedTarget={selectedIntroTarget}
            onSelectTarget={onSelectIntroTarget}
          />
        );

      case 'highlights':
        return (
          <EventHighlightsSection
            key="highlights"
            event={event}
            editable={editableIntro}
            selectedTarget={selectedIntroTarget}
            onSelectTarget={onSelectIntroTarget}
          />
        );

      case 'showcasing':
        return (
          <EventShowcasingSection
            key="showcasing"
            event={event}
            isPreview={isPreview}
            editable={editableIntro}
            selectedTarget={selectedIntroTarget}
            onSelectTarget={onSelectIntroTarget}
          />
        );

      case 'gallery':
        if (!event.gallery?.length) return null;
        return (
          <section key="gallery" className="wk-evt-container" style={{ padding: '36px 24px' }}>
            <h2 className="wk-evt-section-title">Event Gallery</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
              {event.gallery.map((src, i) => (
                <div key={i} className="wk-evt-img-card">
                  <img src={src} alt={`${event.name} gallery ${i + 1}`} style={{ height: '220px' }} />
                </div>
              ))}
            </div>
          </section>
        );

      case 'cta_banner':
        return (
          <EventCtaBannerSection
            key="cta_banner"
            event={event}
            isPreview={isPreview}
            editable={editableIntro}
            selectedTarget={selectedIntroTarget}
            onSelectTarget={onSelectIntroTarget}
          />
        );

      case 'related':
        return <EventRelatedSection key="related" event={event} isPreview={isPreview} />;

      case 'meet_us':
        return (
          <EventMeetUsSection
            key="meet_us"
            event={event}
            isPreview={isPreview}
            editable={editableIntro}
            selectedTarget={selectedIntroTarget}
            onSelectTarget={onSelectIntroTarget}
          />
        );

      case 'credibility':
        return (
          <EventCredibilitySection
            key="credibility"
            event={event}
            isPreview={isPreview}
            editable={editableIntro}
            selectedTarget={selectedIntroTarget}
            onSelectTarget={onSelectIntroTarget}
          />
        );

      case 'recognitions':
        return (
          <EventRecognitionsSection
            key="recognitions"
            event={event}
            isPreview={isPreview}
            editable={editableIntro}
            selectedTarget={selectedIntroTarget}
            onSelectTarget={onSelectIntroTarget}
          />
        );

      case 'testimonials':
        return (
          <React.Fragment key="testimonials">
            <ClientTestimonials />
            <NeedPartnerCallout />
          </React.Fragment>
        );

      default:
        return null;
    }
  };

  return (
    <div className="wk-evt-page">
      {sections.map((s) => renderSection(s.key))}

      {/* Other Published Events (Upcoming & Past) */}
      {allEvents.length > 1 && (
        <section className="wk-evt-container" style={{ padding: '36px 24px 64px' }}>
          <h2 className="wk-evt-section-title">All Webkorps Events</h2>
          <div className="wk-evt-related-grid">
            {allEvents.map((ev) => (
              <Link
                key={ev.id}
                href={`/events/${ev.slug}`}
                style={{ textDecoration: 'none', color: 'inherit' }}
                className="wk-evt-related-card"
              >
                <span style={{ fontSize: '12px', fontWeight: 700, color: '#1582C6' }}>
                  {getLifecycleBadge(ev)} • {ev.eventType}
                </span>
                <strong style={{ fontSize: '1.2rem' }}>{ev.name}</strong>
                <span style={{ fontSize: '13px', color: '#64748B' }}>
                  {formatDateRange(ev.startDate, ev.endDate)} {ev.location ? `• ${ev.location}` : ''}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
