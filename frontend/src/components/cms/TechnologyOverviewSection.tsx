'use client';

import React from 'react';
import { ArrowRight, ArrowUpRight, Calendar, ExternalLink, Image as ImageIcon } from 'lucide-react';
import type { CmsTechnology, EventIntroCtaConfig } from '@/lib/cms/types';
import './TechnologyOverviewSection.css';

interface TechnologyOverviewSectionProps {
  tech: CmsTechnology;
  isPreview?: boolean;
  editable?: boolean;
  selectedTarget?: string | null;
  onSelectTarget?: (target: string) => void;
}

function renderFormattedText(text: string): React.ReactNode {
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const safeHref = /^(https?:\/\/|\/|mailto:|tel:)/i.test(href.trim()) ? href.trim() : '#';
      const isExt = safeHref.startsWith('http');
      return (
        <a
          key={idx}
          href={safeHref}
          target={isExt ? '_blank' : undefined}
          rel={isExt ? 'noopener noreferrer' : undefined}
        >
          {label}
        </a>
      );
    }
    const boldMatch = part.match(/^\*\*([^*]+)\*\*$/);
    if (boldMatch) return <strong key={idx}>{boldMatch[1]}</strong>;
    const italicMatch = part.match(/^\*([^*]+)\*$/);
    if (italicMatch) return <em key={idx}>{italicMatch[1]}</em>;
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function renderCtaIcon(icon: EventIntroCtaConfig['icon']) {
  switch (icon) {
    case 'arrow-right':
      return <ArrowRight size={16} />;
    case 'calendar':
      return <Calendar size={15} />;
    case 'external-link':
      return <ExternalLink size={15} />;
    case 'arrow-up-right':
    default:
      return <ArrowUpRight size={16} />;
  }
}

export function TechnologyOverviewSection({
  tech,
  isPreview = false,
  editable = false,
  selectedTarget = null,
  onSelectTarget,
}: TechnologyOverviewSectionProps) {
  const cfg = tech.overviewConfig;
  if (!cfg || !cfg.visible) return null;

  const { image, background, heading, paragraphs, cta, layout } = cfg;
  const isImgRight = layout.imagePosition === 'right';
  const imgUrl = image.url || '';

  const select = (target: string, e: React.MouseEvent) => {
    if (!editable || !onSelectTarget) return;
    e.stopPropagation();
    onSelectTarget(target);
  };

  const alignItemsMap = {
    start: 'flex-start',
    center: 'center',
    end: 'flex-end',
  } as const;

  const justifyMap = {
    left: 'flex-start',
    center: 'center',
    right: 'flex-end',
  } as const;

  const frameBgStyle: React.CSSProperties =
    background.type === 'solid'
      ? { background: background.solidColor || '#0284C7' }
      : background.type === 'image' && background.bgImageUrl
      ? {
          backgroundImage: `url(${background.bgImageUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: background.bgPosition || 'center center',
        }
      : {
          background: `linear-gradient(${background.gradientAngle}deg, ${background.gradientStart} 0%, ${background.gradientEnd} 100%)`,
        };

  const ctaHref = isPreview ? '#' : cta.url || '/contact-us';
  const ctaTarget = !isPreview && cta.openInNewTab ? '_blank' : undefined;
  const ctaRel = !isPreview && cta.openInNewTab ? 'noopener noreferrer' : undefined;

  const renderHeading = () => {
    const text = heading.text || `Power Your Business with ${tech.name}.`;
    const hl = heading.highlightedText?.trim();
    if (!hl || !text.includes(hl)) return text;
    const idx = text.indexOf(hl);
    return (
      <>
        {text.slice(0, idx)}
        <span style={{ color: heading.highlightColor || '#1887C9' }}>{hl}</span>
        {text.slice(idx + hl.length)}
      </>
    );
  };

  return (
    <section
      className="wk-techov-section"
      style={{
        paddingTop: `${layout.paddingTopPx}px`,
        paddingBottom: `${layout.paddingBottomPx}px`,
      }}
    >
      <div className="wk-techov-inner">
        <div
          className={`wk-techov-composition ${isImgRight ? 'is-img-right' : ''}`}
          style={{
            alignItems: alignItemsMap[layout.verticalAlign] || 'center',
            justifyContent: alignItemsMap[layout.horizontalAlign] || 'flex-start',
            gap: `${layout.columnGapPx}px`,
            minHeight: layout.minHeightPx ? `${layout.minHeightPx}px` : undefined,
            ['--techov-overlap' as string]: `${layout.overlapPx}px`,
          }}
        >
          {/* Visual / Image Column */}
          <div
            onClick={(e) => select('overview:image', e)}
            className={`wk-techov-media-wrap ${editable ? 'wk-evt-editable-target' : ''} ${
              editable && selectedTarget === 'overview:image' ? 'is-selected' : ''
            }`}
            style={{ width: `${image.widthPercent || layout.imageWidthPercent}%` }}
          >
            <div
              className="wk-techov-media-accent"
              style={{ borderRadius: `${image.borderRadius}px` }}
            />
            <div
              className="wk-techov-media-frame"
              style={{
                ...frameBgStyle,
                height: image.aspectRatio === 'auto' ? `${image.heightPx}px` : 'auto',
                aspectRatio: image.aspectRatio === 'auto' ? undefined : image.aspectRatio,
                borderRadius: `${image.borderRadius}px`,
              }}
            >
              {background.overlayOpacity > 0 && (
                <div
                  className="wk-techov-media-overlay"
                  style={{ opacity: Math.min(0.85, Math.max(0, background.overlayOpacity / 100)) }}
                />
              )}
              {imgUrl ? (
                <img
                  src={imgUrl}
                  alt={image.alt || `${tech.name} overview`}
                  style={{
                    objectFit: image.fit,
                    objectPosition: `${image.cropX}% ${image.cropY}%`,
                    transform: `scale(${image.cropZoom})`,
                    transformOrigin: `${image.cropX}% ${image.cropY}%`,
                  }}
                />
              ) : (
                <div className="wk-techov-media-empty">
                  <ImageIcon size={28} />
                  <span>{editable ? `Upload ${tech.name} visual` : tech.name}</span>
                </div>
              )}
            </div>
          </div>

          {/* Overlapping Light Content Panel */}
          <div
            onClick={(e) => select('overview:layout', e)}
            className={`wk-techov-panel ${editable ? 'wk-evt-editable-target' : ''} ${
              editable && selectedTarget === 'overview:layout' ? 'is-selected' : ''
            }`}
            style={{
              background: layout.panelBackground || '#F8FAFC',
              padding: `${layout.panelPaddingPx}px`,
              width: `${layout.contentWidthPercent}%`,
              marginLeft: isImgRight ? 0 : `-${layout.overlapPx}px`,
              marginRight: isImgRight ? `-${layout.overlapPx}px` : 0,
            }}
          >
            <h2
              onClick={(e) => select('overview:heading', e)}
              className={`wk-techov-heading ${editable ? 'wk-evt-editable-target' : ''} ${
                editable && selectedTarget === 'overview:heading' ? 'is-selected' : ''
              }`}
              style={{
                fontFamily: heading.fontFamily === 'inherit' ? 'inherit' : heading.fontFamily,
                fontSize: `${heading.fontSize}px`,
                fontWeight: Number(heading.fontWeight),
                lineHeight: heading.lineHeight,
                letterSpacing: `${heading.letterSpacing}px`,
                color: heading.color || '#0F172A',
                textAlign: heading.align,
                maxWidth: `${heading.maxWidthPx}px`,
              }}
            >
              {renderHeading()}
            </h2>

            <div className="wk-techov-paragraphs">
              {paragraphs.map((p) => {
                const targetKey = `overview:para:${p.id}`;
                return (
                  <p
                    key={p.id}
                    onClick={(e) => select(targetKey, e)}
                    className={`wk-techov-paragraph ${editable ? 'wk-evt-editable-target' : ''} ${
                      editable && selectedTarget === targetKey ? 'is-selected' : ''
                    }`}
                    style={{
                      fontSize: `${p.fontSize}px`,
                      fontWeight: Number(p.fontWeight),
                      lineHeight: p.lineHeight,
                      color: p.color || '#475569',
                      textAlign: p.align,
                    }}
                  >
                    {renderFormattedText(p.text)}
                  </p>
                );
              })}
            </div>

            <div
              className="wk-techov-cta-wrap"
              style={{ justifyContent: justifyMap[cta.align] || 'flex-start' }}
            >
              <a
                href={ctaHref}
                target={ctaTarget}
                rel={ctaRel}
                onClick={(e) => {
                  if (editable || isPreview) {
                    e.preventDefault();
                    select('overview:cta', e);
                  }
                }}
                className={`wk-techov-cta ${editable ? 'wk-evt-editable-target' : ''} ${
                  editable && selectedTarget === 'overview:cta' ? 'is-selected' : ''
                }`}
                style={{
                  background: cta.bgColor || '#1887C9',
                  color: cta.textColor || '#FFFFFF',
                  fontSize: `${cta.fontSize}px`,
                  fontWeight: Number(cta.fontWeight),
                  padding: `${cta.paddingY}px ${cta.paddingX}px`,
                  borderRadius: `${cta.borderRadius}px`,
                  width: cta.width === 'full' ? '100%' : 'auto',
                  height: cta.heightPx > 0 ? `${cta.heightPx}px` : 'auto',
                }}
              >
                {cta.showIcon && cta.iconPosition === 'left' && renderCtaIcon(cta.icon)}
                <span>{cta.label || 'Schedule a Meeting'}</span>
                {cta.showIcon && cta.iconPosition === 'right' && renderCtaIcon(cta.icon)}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
