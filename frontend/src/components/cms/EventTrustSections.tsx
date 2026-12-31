'use client';

import React from 'react';
import { ArrowRight, ArrowUpRight, Award, Calendar, Check, ExternalLink, ShieldCheck, Star } from 'lucide-react';
import type { CmsEvent, EventCredibilityConfig, EventIntroCtaConfig, EventRecognitionItem, EventRecognitionsConfig } from '@/lib/cms/types';
import logoIconImg from '@/assets/about/logo_icon.png';
import { getImgSrc } from '@/utils/image';
import './EventTrustSections.css';

interface SectionEditorProps {
  event: CmsEvent;
  isPreview?: boolean;
  editable?: boolean;
  selectedTarget?: string | null;
  onSelectTarget?: (target: string) => void;
}

const SHADOW_MAP: Record<'none' | 'sm' | 'md' | 'lg', string> = {
  none: 'none',
  sm: '0 4px 14px rgba(15, 23, 42, 0.05)',
  md: '0 14px 36px rgba(15, 23, 42, 0.06)',
  lg: '0 22px 48px rgba(15, 23, 42, 0.1)',
};

function renderCtaIcon(icon: EventIntroCtaConfig['icon']) {
  switch (icon) {
    case 'arrow-right':
      return <ArrowRight size={15} />;
    case 'calendar':
      return <Calendar size={14} />;
    case 'external-link':
      return <ExternalLink size={14} />;
    case 'arrow-up-right':
    default:
      return <ArrowUpRight size={15} />;
  }
}

function renderRecIcon(icon: EventRecognitionItem['icon'], color: string) {
  switch (icon) {
    case 'award':
      return <Award size={14} color={color} />;
    case 'shield':
      return <ShieldCheck size={14} color={color} />;
    case 'star':
      return <Star size={14} color={color} />;
    case 'check':
    default:
      return <Check size={14} strokeWidth={2.8} color={color} />;
  }
}

export function EventMeetUsSection({
  event,
  isPreview = false,
  editable = false,
  selectedTarget = null,
  onSelectTarget,
}: SectionEditorProps) {
  const cfg = event.meetUsConfig;
  if (!cfg || !cfg.visible) return null;

  const select = (target: string, e: React.MouseEvent) => {
    if (!editable || !onSelectTarget) return;
    e.stopPropagation();
    onSelectTarget(target);
  };

  const ctaHref = isPreview ? '#' : cfg.cta.url || event.ctaUrl || '/contact-us';
  const ctaTarget = !isPreview && cfg.cta.openInNewTab ? '_blank' : undefined;
  const ctaRel = !isPreview && cfg.cta.openInNewTab ? 'noopener noreferrer' : undefined;

  return (
    <section
      className="wk-evt-meet-section"
      style={{
        paddingTop: `${cfg.paddingTopPx}px`,
        paddingBottom: `${cfg.paddingBottomPx}px`,
      }}
    >
      <div className="wk-evt-trust-inner" style={{ maxWidth: `${cfg.containerMaxWidthPx}px` }}>
        <div className="wk-evt-meet-row">
          <div className="wk-evt-meet-text" style={{ textAlign: cfg.headingAlign }}>
            <h2
              onClick={(e) => select('meet_us:heading', e)}
              className={`wk-evt-meet-heading ${editable ? 'wk-evt-editable-target' : ''} ${
                editable && selectedTarget === 'meet_us:heading' ? 'is-selected' : ''
              }`}
              style={{
                fontFamily: cfg.headingFontFamily === 'inherit' ? 'inherit' : cfg.headingFontFamily,
                fontSize: `${cfg.headingFontSize}px`,
                fontWeight: Number(cfg.headingFontWeight),
                lineHeight: cfg.headingLineHeight,
                color: cfg.headingColor || '#0F172A',
              }}
            >
              {editable && selectedTarget === 'meet_us:heading' && (
                <span className="wk-evt-target-badge">Meet Us Heading</span>
              )}
              {cfg.headingPrefix}{' '}
              <span style={{ color: cfg.highlightColor || '#1887C9' }}>
                {cfg.highlightedText || event.name}
              </span>
            </h2>

            {cfg.description && (
              <p
                onClick={(e) => select('meet_us:description', e)}
                className={`wk-evt-meet-desc ${editable ? 'wk-evt-editable-target' : ''} ${
                  editable && selectedTarget === 'meet_us:description' ? 'is-selected' : ''
                }`}
                style={{
                  fontSize: `${cfg.descFontSize}px`,
                  fontWeight: Number(cfg.descFontWeight),
                  lineHeight: cfg.descLineHeight,
                  color: cfg.descColor || '#475569',
                  maxWidth: `${cfg.descMaxWidthPx}px`,
                }}
              >
                {editable && selectedTarget === 'meet_us:description' && (
                  <span className="wk-evt-target-badge">Description</span>
                )}
                {cfg.description}
              </p>
            )}
          </div>

          {cfg.showCta && (
            <a
              href={ctaHref}
              target={ctaTarget}
              rel={ctaRel}
              onClick={(e) => {
                if (editable || isPreview) {
                  e.preventDefault();
                  select('meet_us:cta', e);
                }
              }}
              className={`wk-evt-meet-cta ${editable ? 'wk-evt-editable-target' : ''} ${
                editable && selectedTarget === 'meet_us:cta' ? 'is-selected' : ''
              }`}
              style={{
                background: cfg.cta.bgColor || '#1887C9',
                color: cfg.cta.textColor || '#FFFFFF',
                fontSize: `${cfg.cta.fontSize}px`,
                fontWeight: Number(cfg.cta.fontWeight),
                padding: `${cfg.cta.paddingY}px ${cfg.cta.paddingX}px`,
                borderRadius: `${cfg.cta.borderRadius}px`,
              }}
            >
              {editable && selectedTarget === 'meet_us:cta' && (
                <span className="wk-evt-target-badge">Meet Us CTA</span>
              )}
              {cfg.cta.showIcon && cfg.cta.iconPosition === 'left' && renderCtaIcon(cfg.cta.icon)}
              <span>{cfg.cta.label || 'Schedule a Meeting'}</span>
              {cfg.cta.showIcon && cfg.cta.iconPosition === 'right' && renderCtaIcon(cfg.cta.icon)}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export function EventCredibilitySection({
  event,
  editable = false,
  selectedTarget = null,
  onSelectTarget,
}: SectionEditorProps) {
  const cfg: EventCredibilityConfig | undefined = event.credibilityConfig;
  if (!cfg || !cfg.visible) return null;

  const visibleStats = (cfg.stats || []).filter((s) => s.visible);
  const select = (target: string, e: React.MouseEvent) => {
    if (!editable || !onSelectTarget) return;
    e.stopPropagation();
    onSelectTarget(target);
  };

  return (
    <section
      className="wk-evt-cred-section"
      style={{
        paddingTop: `${cfg.paddingTopPx}px`,
        paddingBottom: `${cfg.paddingBottomPx}px`,
      }}
    >
      <div className="wk-evt-trust-inner" style={{ maxWidth: `${cfg.containerMaxWidthPx}px` }}>
        <div
          onClick={(e) => select('credibility:intro', e)}
          className={`wk-evt-cred-card ${editable ? 'wk-evt-editable-target' : ''} ${
            editable && selectedTarget === 'credibility:intro' ? 'is-selected' : ''
          }`}
          style={{
            background: cfg.containerBg || '#FFFFFF',
            padding: `${cfg.containerPaddingPx}px`,
            borderRadius: `${cfg.borderRadius}px`,
            boxShadow: SHADOW_MAP[cfg.shadow] || SHADOW_MAP.md,
            textAlign: cfg.align,
          }}
        >
          {editable && selectedTarget === 'credibility:intro' && (
            <span className="wk-evt-target-badge">Credibility Card</span>
          )}

          {cfg.iconType !== 'none' && (
            <div className="wk-evt-cred-icon-wrap">
              {cfg.iconType === 'custom' && cfg.iconUrl ? (
                <img src={cfg.iconUrl} alt="Credibility icon" />
              ) : (
                <img src={getImgSrc(logoIconImg)} alt="Webkorps" />
              )}
            </div>
          )}

          <h2
            className="wk-evt-cred-heading"
            style={{
              fontFamily: cfg.headingFontFamily === 'inherit' ? 'inherit' : cfg.headingFontFamily,
              fontSize: `${cfg.headingFontSize}px`,
              fontWeight: Number(cfg.headingFontWeight),
              color: cfg.headingColor || '#0F172A',
            }}
          >
            {cfg.heading}
          </h2>

          {cfg.description && (
            <p
              className="wk-evt-cred-desc"
              style={{
                fontSize: `${cfg.descFontSize}px`,
                color: cfg.descColor || '#64748B',
              }}
            >
              {cfg.description}
            </p>
          )}

          <hr
            className="wk-evt-cred-divider"
            style={{
              borderTop: `${cfg.dividerThickness}px solid ${cfg.dividerColor || '#E2E8F0'}`,
            }}
          />

          <div
            className="wk-evt-cred-stats"
            style={{
              ['--cred-cols' as string]: cfg.columns || 4,
              gap: `${cfg.statsGapPx}px`,
            }}
          >
            {visibleStats.map((stat, idx) => {
              const targetKey = `credibility:stat:${stat.id}`;
              return (
                <div
                  key={stat.id}
                  onClick={(e) => select(targetKey, e)}
                  className={`wk-evt-cred-stat ${editable ? 'wk-evt-editable-target' : ''} ${
                    editable && selectedTarget === targetKey ? 'is-selected' : ''
                  }`}
                  style={{ textAlign: cfg.align }}
                >
                  {editable && selectedTarget === targetKey && (
                    <span className="wk-evt-target-badge">Stat {idx + 1}</span>
                  )}
                  <div
                    className="wk-evt-cred-stat-val"
                    style={{
                      fontSize: `${cfg.numberFontSize}px`,
                      fontWeight: Number(cfg.numberFontWeight),
                      color: cfg.numberColor || '#1887C9',
                    }}
                  >
                    {stat.prefix}
                    {stat.value}
                    {stat.suffix}
                  </div>
                  <div
                    className="wk-evt-cred-stat-label"
                    style={{
                      fontSize: `${cfg.labelFontSize}px`,
                      color: cfg.labelColor || '#64748B',
                    }}
                  >
                    {stat.label}
                  </div>
                  {stat.description && <p className="wk-evt-cred-stat-desc">{stat.description}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function EventRecognitionsSection({
  event,
  isPreview = false,
  editable = false,
  selectedTarget = null,
  onSelectTarget,
}: SectionEditorProps) {
  const cfg: EventRecognitionsConfig | undefined = event.recognitionsConfig;
  if (!cfg || !cfg.visible) return null;

  const visibleItems = (cfg.items || []).filter((i) => i.visible);
  if (visibleItems.length === 0 && !editable) return null;

  const select = (target: string, e: React.MouseEvent) => {
    if (!editable || !onSelectTarget) return;
    e.stopPropagation();
    onSelectTarget(target);
  };

  const cols =
    cfg.preset === '1-col'
      ? 1
      : cfg.preset === '3-col'
      ? 3
      : cfg.preset === '4-col'
      ? 4
      : cfg.columns || 2;

  return (
    <section
      className="wk-evt-rec-section"
      style={{
        paddingTop: `${cfg.paddingTopPx}px`,
        paddingBottom: `${cfg.paddingBottomPx}px`,
      }}
    >
      <div className="wk-evt-trust-inner" style={{ maxWidth: `${cfg.containerMaxWidthPx}px` }}>
        <div className="wk-evt-rec-divider-top">
          <div className="wk-evt-rec-header" style={{ textAlign: cfg.align }}>
            <h2
              onClick={(e) => select('recognitions:header', e)}
              className={`wk-evt-rec-title ${editable ? 'wk-evt-editable-target' : ''} ${
                editable && selectedTarget === 'recognitions:header' ? 'is-selected' : ''
              }`}
              style={{
                fontFamily: cfg.headingFontFamily === 'inherit' ? 'inherit' : cfg.headingFontFamily,
                fontSize: `${cfg.headingFontSize}px`,
                fontWeight: Number(cfg.headingFontWeight),
                color: cfg.headingColor || '#0F172A',
              }}
            >
              {editable && selectedTarget === 'recognitions:header' && (
                <span className="wk-evt-target-badge">Recognitions Heading</span>
              )}
              {cfg.headingPrefix}{' '}
              <span style={{ color: cfg.highlightColor || '#1887C9' }}>{cfg.highlightedText}</span>
            </h2>

            {cfg.subtitle && (
              <p
                className="wk-evt-rec-sub"
                style={{
                  fontSize: `${cfg.subtitleFontSize}px`,
                  color: cfg.subtitleColor || '#475569',
                }}
              >
                {cfg.subtitle}
              </p>
            )}
          </div>

          <div
            className="wk-evt-rec-grid"
            style={{
              ['--rec-cols' as string]: cols,
              columnGap: `${cfg.cardGapPx}px`,
              rowGap: `${cfg.rowGapPx}px`,
            }}
          >
            {visibleItems.map((item, idx) => {
              const targetKey = `recognitions:item:${item.id}`;
              const cardContent = (
                <>
                  {editable && selectedTarget === targetKey && (
                    <span className="wk-evt-target-badge">Item {idx + 1}</span>
                  )}
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.text} className="wk-evt-rec-img" />
                  ) : (
                    item.icon !== 'none' && (
                      <span
                        className="wk-evt-rec-badge"
                        style={{ background: cfg.iconBg || '#1887C9' }}
                      >
                        {renderRecIcon(item.icon, cfg.iconColor || '#FFFFFF')}
                      </span>
                    )
                  )}
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div
                      style={{
                        fontFamily: cfg.cardTextFontFamily === 'inherit' ? 'inherit' : cfg.cardTextFontFamily,
                        fontSize: `${cfg.cardTextFontSize}px`,
                        fontWeight: Number(cfg.cardTextFontWeight),
                        color: cfg.cardTextColor || '#0F172A',
                        lineHeight: 1.4,
                      }}
                    >
                      {item.text}
                    </div>
                    {item.description && (
                      <div style={{ fontSize: '13px', color: '#64748B', marginTop: '3px' }}>
                        {item.description}
                      </div>
                    )}
                  </div>
                </>
              );

              const cardStyle: React.CSSProperties = {
                background: cfg.cardBg || '#FFFFFF',
                padding: `${cfg.cardPaddingPx}px`,
                minHeight: `${cfg.cardMinHeightPx}px`,
                borderRadius: `${cfg.borderRadius}px`,
                borderBottomWidth: `${cfg.bottomBorderThickness}px`,
                borderBottomColor: cfg.borderColor || '#1887C9',
                boxShadow: SHADOW_MAP[cfg.shadow] || SHADOW_MAP.sm,
                textAlign: cfg.align,
              };

              if (item.url && !isPreview && !editable) {
                return (
                  <a
                    key={item.id}
                    href={item.url}
                    className="wk-evt-rec-card"
                    style={cardStyle}
                  >
                    {cardContent}
                  </a>
                );
              }

              return (
                <div
                  key={item.id}
                  onClick={(e) => select(targetKey, e)}
                  className={`wk-evt-rec-card ${editable ? 'wk-evt-editable-target' : ''} ${
                    editable && selectedTarget === targetKey ? 'is-selected' : ''
                  }`}
                  style={cardStyle}
                >
                  {cardContent}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
