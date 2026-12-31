'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { HeroBackground } from '@/components/HeroBackground';
import type { CmsTechnology, TechnologySectionItem } from '@/lib/cms/types';
import { TechnologyOverviewSection } from './TechnologyOverviewSection';
import { TechnologyWhyChooseSection } from './TechnologyWhyChooseSection';
import { TechnologyServicesSection } from './TechnologyServicesSection';
import { TechnologyBenefitsSection } from './TechnologyBenefitsSection';
import { EventCtaBannerSection } from './EventCtaBannerSection';
import { TechnologyExpertise } from '@/sections/technologies/TechnologyExpertise/TechnologyExpertise';
import { TECHNOLOGY_CATEGORIES, TechCategory } from '@/sections/technologies/TechnologyExpertise/technologyData';
import { ProvenDeliveryProcess } from '@/sections/custom-software/ProvenDeliveryProcess/ProvenDeliveryProcess';
import { PROVEN_DELIVERY_STEPS } from '@/sections/custom-software/ProvenDeliveryProcess/provenDeliveryProcessData';
import './TechnologyPageView.css';

interface TechnologyPageViewProps {
  tech: CmsTechnology;
  isPreview?: boolean;
  editable?: boolean;
  selectedTarget?: string | null;
  onSelectTarget?: (target: string) => void;
}

export function TechnologyPageView({
  tech,
  isPreview = false,
  editable = false,
  selectedTarget = null,
  onSelectTarget,
}: TechnologyPageViewProps) {
  const h = tech.heroConfig;

  const select = (target: string, e: React.MouseEvent) => {
    if (!editable || !onSelectTarget) return;
    e.stopPropagation();
    onSelectTarget(target);
  };

  const alignItemsMap = {
    left: 'flex-start',
    center: 'center',
    right: 'flex-end',
  } as const;

  const justifyMap = {
    left: 'flex-start',
    center: 'center',
    right: 'flex-end',
  } as const;

  const heroBgStyle =
    h.bgMode === 'solid'
      ? h.bgColor || '#FFFFFF'
      : h.bgMode === 'gradient'
        ? `linear-gradient(180deg, ${h.bgColor || '#F0F9FF'} 0%, #FFFFFF 100%)`
        : '#FFFFFF';

  const ctaHref = isPreview ? '#' : h.ctaUrl || '/contact-us';
  const ctaTarget = !isPreview && h.ctaOpenInNewTab ? '_blank' : undefined;
  const ctaRel = !isPreview && h.ctaOpenInNewTab ? 'noopener noreferrer' : undefined;

  const renderHeadingContent = () => {
    const text = h.headingText || `${tech.name} Development Company`;
    const hl = h.highlightedText?.trim();
    if (!hl || !text.includes(hl)) {
      return text;
    }
    const idx = text.indexOf(hl);
    return (
      <>
        {text.slice(0, idx)}
        <span style={{ color: h.highlightColor || '#1887C9' }}>{hl}</span>
        {text.slice(idx + hl.length)}
      </>
    );
  };

  const renderSection = (sec: TechnologySectionItem) => {
    if (!sec.visible) return null;
    const targetKey = `section:${sec.id}`;

    if (sec.layout === 'banner') {
      return (
        <section
          key={sec.id}
          onClick={(e) => select(targetKey, e)}
          className={`wk-techd-sec ${editable ? 'wk-evt-editable-target' : ''} ${editable && selectedTarget === targetKey ? 'is-selected' : ''
            }`}
          style={{
            paddingTop: `${sec.paddingTopPx}px`,
            paddingBottom: `${sec.paddingBottomPx}px`,
          }}
        >
          <div className="wk-techd-sec-inner">
            <div
              className="wk-techd-banner"
              style={{
                background: sec.backgroundColor || '#0F172A',
                color: sec.headingColor || '#FFFFFF',
              }}
            >
              <div>
                <h2 className="wk-techd-sec-title" style={{ color: sec.headingColor || '#FFFFFF' }}>
                  {sec.heading}
                </h2>
                {sec.subheading && (
                  <p className="wk-techd-sec-sub" style={{ color: sec.textColor || '#CBD5E1' }}>
                    {sec.subheading}
                  </p>
                )}
              </div>
              {sec.ctaLabel && (
                <Link
                  href={isPreview ? '#' : sec.ctaUrl || '/contact-us'}
                  onClick={(e) => isPreview && e.preventDefault()}
                  className="wk-techd-cta"
                  style={{
                    background: '#1887C9',
                    color: '#FFFFFF',
                    padding: '13px 26px',
                    borderRadius: '9999px',
                    fontSize: '15px',
                  }}
                >
                  <span>{sec.ctaLabel}</span>
                  <ArrowUpRight size={16} />
                </Link>
              )}
            </div>
          </div>
        </section>
      );
    }

    if (sec.layout === 'split-left' || sec.layout === 'split-right') {
      return (
        <section
          key={sec.id}
          onClick={(e) => select(targetKey, e)}
          className={`wk-techd-sec ${editable ? 'wk-evt-editable-target' : ''} ${editable && selectedTarget === targetKey ? 'is-selected' : ''
            }`}
          style={{
            background: sec.backgroundColor || '#FFFFFF',
            paddingTop: `${sec.paddingTopPx}px`,
            paddingBottom: `${sec.paddingBottomPx}px`,
          }}
        >
          <div className="wk-techd-sec-inner">
            <div className={`wk-techd-split ${sec.layout === 'split-left' ? 'is-left' : ''}`}>
              <div className="wk-techd-split-body">
                <h2 className="wk-techd-sec-title" style={{ color: sec.headingColor || '#0F172A' }}>
                  {sec.heading}
                </h2>
                {sec.subheading && (
                  <p className="wk-techd-sec-sub" style={{ color: sec.textColor || '#475569', marginBottom: '14px' }}>
                    {sec.subheading}
                  </p>
                )}
                {sec.body && (
                  <p style={{ margin: '0 0 20px', fontSize: '16px', lineHeight: 1.7, color: sec.textColor || '#475569' }}>
                    {sec.body}
                  </p>
                )}
                {sec.ctaLabel && (
                  <Link
                    href={isPreview ? '#' : sec.ctaUrl || '/contact-us'}
                    onClick={(e) => isPreview && e.preventDefault()}
                    className="wk-techd-cta"
                    style={{
                      background: '#1887C9',
                      color: '#FFFFFF',
                      padding: '11px 22px',
                      borderRadius: '9999px',
                      fontSize: '14px',
                    }}
                  >
                    <span>{sec.ctaLabel}</span>
                    <ArrowUpRight size={15} />
                  </Link>
                )}
              </div>
              {sec.imageUrl && (
                <div
                  className="wk-techd-split-img"
                  style={{ width: `${sec.imageWidthPercent || 46}%`, height: `${sec.imageHeightPx || 340}px` }}
                >
                  <img
                    src={sec.imageUrl}
                    alt={sec.imageAlt || sec.heading}
                    style={{ objectFit: sec.imageFit || 'cover' }}
                  />
                </div>
              )}
            </div>
          </div>
        </section>
      );
    }

    const colsClass =
      sec.layout === 'grid-2' ? 'cols-2' : sec.layout === 'list' ? 'cols-1' : 'cols-3';

    return (
      <section
        key={sec.id}
        onClick={(e) => select(targetKey, e)}
        className={`wk-techd-sec ${editable ? 'wk-evt-editable-target' : ''} ${editable && selectedTarget === targetKey ? 'is-selected' : ''
          }`}
        style={{
          background: sec.backgroundColor || '#FFFFFF',
          paddingTop: `${sec.paddingTopPx}px`,
          paddingBottom: `${sec.paddingBottomPx}px`,
        }}
      >
        <div className="wk-techd-sec-inner">
          <div className="wk-techd-sec-head">
            <h2 className="wk-techd-sec-title" style={{ color: sec.headingColor || '#0F172A' }}>
              {sec.heading}
            </h2>
            {sec.subheading && (
              <p className="wk-techd-sec-sub" style={{ color: sec.textColor || '#475569' }}>
                {sec.subheading}
              </p>
            )}
          </div>

          {sec.items && sec.items.length > 0 && (
            <div className={`wk-techd-grid ${colsClass}`}>
              {sec.items.map((item) => (
                <div key={item.id} className="wk-techd-card">
                  <h3>{item.title}</h3>
                  {item.description && <p>{item.description}</p>}
                  {item.url && (
                    <Link
                      href={isPreview ? '#' : item.url}
                      onClick={(e) => isPreview && e.preventDefault()}
                      style={{
                        marginTop: '6px',
                        fontSize: '14px',
                        fontWeight: 600,
                        color: '#1887C9',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      Learn more <ArrowUpRight size={14} />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    );
  };

  return (
    <div className="wk-techd-page">
      {/* Hero Section (Reusing shared Webkorps HeroBackground) */}
      <section
        onClick={(e) => select('hero:layout', e)}
        className={`wk-techd-hero ${editable ? 'wk-evt-editable-target' : ''} ${editable && selectedTarget === 'hero:layout' ? 'is-selected' : ''
          }`}
        style={{
          background: heroBgStyle,
          minHeight: `${h.minHeightPx}px`,
          paddingTop: `${h.paddingTopPx}px`,
          paddingBottom: `${h.paddingBottomPx}px`,
        }}
      >
        {h.bgMode === 'shared' && <HeroBackground />}

        <div
          className="wk-techd-hero-inner"
          style={{
            maxWidth: `${h.containerMaxWidthPx}px`,
            alignItems: alignItemsMap[h.contentAlign] || 'center',
            gap: `${h.elementGapPx}px`,
          }}
        >
          {h.showBadge && (
            <span
              onClick={(e) => select('hero:badge', e)}
              className={`wk-techd-badge ${editable ? 'wk-evt-editable-target' : ''} ${editable && selectedTarget === 'hero:badge' ? 'is-selected' : ''
                }`}
              style={{
                background: h.badgeBg || '#E0F2FE',
                color: h.badgeColor || '#0F172A',
                fontSize: `${h.badgeFontSize}px`,
                padding: `${h.badgePaddingY}px ${h.badgePaddingX}px`,
                borderRadius: `${h.badgeRadius}px`,
              }}
            >
              {h.badgeText || tech.name}
            </span>
          )}

          <div
            className="wk-techd-heading-wrap"
            style={{
              justifyContent: justifyMap[h.headingAlign] || 'center',
              maxWidth: `${h.headingMaxWidthPx}px`,
            }}
          >
            <h1
              onClick={(e) => select('hero:heading', e)}
              className={`wk-techd-heading ${editable ? 'wk-evt-editable-target' : ''} ${editable && selectedTarget === 'hero:heading' ? 'is-selected' : ''
                }`}
              style={{
                fontFamily: h.headingFontFamily === 'inherit' ? 'inherit' : h.headingFontFamily,
                fontSize: `${h.headingFontSize}px`,
                fontWeight: Number(h.headingFontWeight),
                lineHeight: h.headingLineHeight,
                letterSpacing: `${h.headingLetterSpacing}px`,
                color: h.headingColor || '#0F172A',
                textAlign: h.headingAlign,
              }}
            >
              {renderHeadingContent()}
              {h.showCursor && (
                <span className="wk-techd-cursor" aria-hidden="true">
                  <svg width="46" height="46" viewBox="0 0 26 26" fill="none">
                    <circle cx="9" cy="9" r="7" fill="#0F172A" />
                    <path
                      d="M11 11L23 16.5L17.5 18.2L15.8 23.5L11 11Z"
                      fill="#0F172A"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              )}
            </h1>
          </div>

          {h.descriptionText && (
            <p
              onClick={(e) => select('hero:desc', e)}
              className={`wk-techd-desc ${editable ? 'wk-evt-editable-target' : ''} ${editable && selectedTarget === 'hero:desc' ? 'is-selected' : ''
                }`}
              style={{
                fontSize: `${h.descFontSize}px`,
                color: h.descColor || '#64748B',
                lineHeight: h.descLineHeight,
                maxWidth: `${h.descMaxWidthPx}px`,
                textAlign: h.descAlign,
              }}
            >
              {h.descriptionText}
            </p>
          )}

          {h.ctaLabel && (
            <a
              href={ctaHref}
              target={ctaTarget}
              rel={ctaRel}
              onClick={(e) => {
                if (editable || isPreview) {
                  e.preventDefault();
                  select('hero:cta', e);
                }
              }}
              className={`wk-techd-cta ${editable ? 'wk-evt-editable-target' : ''} ${editable && selectedTarget === 'hero:cta' ? 'is-selected' : ''
                }`}
              style={{
                background: h.ctaBgColor || '#1887C9',
                color: h.ctaTextColor || '#FFFFFF',
                fontSize: `${h.ctaFontSize}px`,
                padding: `${h.ctaPaddingY}px ${h.ctaPaddingX}px`,
                borderRadius: `${h.ctaRadius}px`,
              }}
            >
              <span>{h.ctaLabel}</span>
              {h.ctaShowIcon && <ArrowUpRight size={16} />}
            </a>
          )}
        </div>
      </section>

      {/* Technology Overview Section (Second Section) */}
      <TechnologyOverviewSection
        tech={tech}
        isPreview={isPreview}
        editable={editable}
        selectedTarget={selectedTarget}
        onSelectTarget={onSelectTarget}
      />

      {/* Why Choose Webkorps Section */}
      <TechnologyWhyChooseSection
        tech={tech}
        isPreview={isPreview}
        editable={editable}
        selectedTarget={selectedTarget}
        onSelectTarget={onSelectTarget}
      />

      {/* Development Services Accordion Section */}
      <TechnologyServicesSection
        tech={tech}
        editable={editable}
        selectedTarget={selectedTarget}
        onSelectTarget={onSelectTarget}
      />

      {/* Future-Ready Technology Section (Reused) */}
      {(() => {
        const fr = tech.futureReadyConfig;
        if (!fr?.visible) return null;

        const builtinIconMap = new Map<string, React.ReactNode>();
        for (const cat of TECHNOLOGY_CATEGORIES) {
          for (const item of cat.technologies) {
            builtinIconMap.set(item.id, item.icon);
          }
        }

        const mappedCategories: TechCategory[] = (fr.categories || [])
          .filter((c) => c.visible)
          .map((cat) => ({
            id: cat.id,
            name: cat.name,
            panelTitle: cat.panelTitle,
            description: cat.description,
            technologies: (cat.technologies || [])
              .filter((t) => t.visible)
              .map((t) => ({
                id: t.id,
                name: t.name,
                label: t.label || undefined,
                icon: t.logoUrl ? (
                  <img
                    src={t.logoUrl}
                    alt={t.alt || t.name}
                    style={{ width: '48px', height: '48px', objectFit: 'contain' }}
                  />
                ) : (
                  builtinIconMap.get(t.builtinIconId) || (
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#1887C9' }}>
                      {t.name.slice(0, 4)}
                    </span>
                  )
                ),
              })),
          }));

        if (mappedCategories.length === 0) return null;

        const headingText = fr.headingText || 'Future-Ready Technology';
        const hl = (fr.highlightedText || '').trim();
        let headingNode: React.ReactNode = <span className="wk-tech-exp__title-dark">{headingText}</span>;
        if (hl) {
          const idx = headingText.toLowerCase().indexOf(hl.toLowerCase());
          if (idx !== -1) {
            headingNode = (
              <>
                {idx > 0 && <span className="wk-tech-exp__title-dark">{headingText.slice(0, idx)}</span>}
                <span className="wk-tech-exp__title-blue">{headingText.slice(idx, idx + hl.length)}</span>
                {idx + hl.length < headingText.length && (
                  <span className="wk-tech-exp__title-dark">{headingText.slice(idx + hl.length)}</span>
                )}
              </>
            );
          }
        }

        return (
          <div
            onClick={(e) => select('future_ready', e)}
            className={`${editable ? 'wk-evt-editable-target' : ''} ${
              editable && selectedTarget === 'future_ready' ? 'is-selected' : ''
            }`}
          >
            <TechnologyExpertise
              id="future-ready-technology"
              headingNode={headingNode}
              subtitle={fr.subtitle}
              categories={mappedCategories}
              defaultActiveCategoryId={fr.defaultActiveCategoryId}
            />
          </div>
        );
      })()}

      {/* A Proven Delivery Process Section (Reused) */}
      {(() => {
        const dp = tech.deliveryProcessConfig;
        if (!dp?.visible) return null;
        const visibleSteps = (dp.steps || []).filter((s) => s.visible);
        if (visibleSteps.length === 0) return null;

        const iconByKey = new Map(PROVEN_DELIVERY_STEPS.map((s) => [s.id, s.icon]));
        const fallbackIcon = PROVEN_DELIVERY_STEPS[0]?.icon;
        const mappedSteps = visibleSteps.map((s, idx) => ({
          id: s.id,
          stepNumber: idx + 1,
          title: s.title,
          description: s.description,
          position: (idx % 2 === 0 ? 'below' : 'above') as 'below' | 'above',
          icon: iconByKey.get(s.iconKey) ?? fallbackIcon,
        }));

        const headingText = dp.headingText || 'A Proven Delivery Process';
        const hl = (dp.highlightedText || '').trim();
        let titleNode: React.ReactNode = headingText;
        if (hl) {
          const idx = headingText.toLowerCase().indexOf(hl.toLowerCase());
          if (idx !== -1) {
            titleNode = (
              <>
                {headingText.slice(0, idx)}
                <span className="pdp-title-blue">{headingText.slice(idx, idx + hl.length)}</span>
                {headingText.slice(idx + hl.length)}
              </>
            );
          }
        }

        return (
          <div
            onClick={(e) => select('delivery_process', e)}
            className={`${editable ? 'wk-evt-editable-target' : ''} ${
              editable && selectedTarget === 'delivery_process' ? 'is-selected' : ''
            }`}
          >
            <ProvenDeliveryProcess
              title={titleNode}
              subtitle={dp.subtitle}
              steps={mappedSteps}
            />
          </div>
        );
      })()}

      {/* Benefits of Technology Section */}
      <TechnologyBenefitsSection
        tech={tech}
        editable={editable}
        selectedTarget={selectedTarget}
        onSelectTarget={onSelectTarget}
      />

      {/* Shared Let's Connect CTA Banner below the 6 Benefits cards */}
      <EventCtaBannerSection
        isPreview={isPreview}
        configOverride={{
          visible: true,
          headingPrefix: 'Ready to Build with',
          highlightedText: `${tech.name}?`,
          highlightColor: '#FFFFFF',
          headingFontFamily: 'inherit',
          headingFontSize: 44,
          headingFontWeight: '700',
          headingLineHeight: 1.15,
          headingLetterSpacing: -0.8,
          headingColor: '#FFFFFF',
          headingAlign: 'left',
          headingMaxWidthPx: 540,
          description: `Schedule a meeting with our ${tech.name} experts to explore scalable solutions and opportunities.`,
          descFontFamily: 'inherit',
          descFontSize: 16,
          descFontWeight: '400',
          descLineHeight: 1.6,
          descColor: 'rgba(255, 255, 255, 0.92)',
          descAlign: 'left',
          descMaxWidthPx: 460,
          cta: {
            label: 'Schedule a Meeting',
            url: '/contact-us',
            linkType: 'internal',
            openInNewTab: false,
            bgColor: '#FFFFFF',
            textColor: '#1887C9',
            fontSize: 15,
            fontWeight: '600',
            paddingX: 26,
            paddingY: 13,
            width: 'auto',
            heightPx: 0,
            borderRadius: 9999,
            showIcon: true,
            icon: 'arrow-up-right',
            iconPosition: 'right',
            align: 'left',
          },
          image: {
            url: '/images/events/mwc-cta.png',
            alt: `Connect with Webkorps ${tech.name} experts`,
            widthPx: 340,
            heightPx: 260,
            maxWidthPx: 380,
            maxHeightPx: 300,
            fit: 'contain',
            align: 'right',
            posX: 0,
            posY: 0,
          },
          background: {
            type: 'gradient',
            gradientStart: '#0672BA',
            gradientMid: '#2D9EE0',
            gradientEnd: '#CFE9FB',
            gradientAngle: 105,
            solidColor: '#1887C9',
          },
          layout: {
            containerMaxWidthPx: 1180,
            minHeightPx: 340,
            paddingY: 48,
            paddingX: 52,
            contentWidthPercent: 54,
            verticalAlign: 'center',
            borderRadius: 20,
          },
        }}
      />

      {/* Dynamic Detail Sections */}
      {(tech.sections || []).filter((sec) => sec.type !== 'services' && sec.type !== 'process').map((sec) => renderSection(sec))}
    </div>
  );
}
