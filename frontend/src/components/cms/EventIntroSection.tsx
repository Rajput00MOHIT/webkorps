'use client';

import React from 'react';
import { ArrowRight, ArrowUpRight, Calendar, ExternalLink, Image as ImageIcon } from 'lucide-react';
import type { CmsEvent, EventIntroConfig, EventIntroCtaConfig } from '@/lib/cms/types';
import './EventIntroSection.css';

interface EventIntroSectionProps {
  event: CmsEvent;
  configOverride?: EventIntroConfig;
  targetPrefix?: 'intro' | 'about';
  isPreview?: boolean;
  editable?: boolean;
  selectedTarget?: string | null;
  onSelectTarget?: (target: string) => void;
}

/**
 * Safely renders inline markdown-like links [label](url), **bold**, and *italic*
 * without dangerouslySetInnerHTML.
 */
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
    if (boldMatch) {
      return <strong key={idx}>{boldMatch[1]}</strong>;
    }
    const italicMatch = part.match(/^\*([^*]+)\*$/);
    if (italicMatch) {
      return <em key={idx}>{italicMatch[1]}</em>;
    }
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

export function EventIntroSection({
  event,
  configOverride,
  targetPrefix = 'intro',
  isPreview = false,
  editable = false,
  selectedTarget = null,
  onSelectTarget,
}: EventIntroSectionProps) {
  const cfg = configOverride || event.introConfig;
  if (!cfg || !cfg.visible) {
    return null;
  }

  const { image, heading, paragraphs, cta, layout } = cfg;
  const isImgRight = layout.imagePosition === 'right';
  const imgUrl = image.url || (targetPrefix === 'intro' ? event.heroImage : event.featuredImage) || '';

  const select = (target: string, e: React.MouseEvent) => {
    if (!editable || !onSelectTarget) return;
    e.stopPropagation();
    onSelectTarget(`${targetPrefix}:${target}`);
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

  const ctaHref = isPreview ? '#' : cta.url || event.ctaUrl || '/contact-us';
  const ctaTarget = !isPreview && cta.openInNewTab ? '_blank' : undefined;
  const ctaRel = !isPreview && cta.openInNewTab ? 'noopener noreferrer' : undefined;

  return (
    <section
      className="wk-evt-intro-section"
      style={{
        paddingTop: `${layout.paddingTopPx}px`,
        paddingBottom: `${layout.paddingBottomPx}px`,
      }}
    >
      <div className="wk-evt-intro-inner">
        <div
          className={`wk-evt-intro-composition ${isImgRight ? 'is-img-right' : ''}`}
          style={{
            alignItems: alignItemsMap[layout.verticalAlign] || 'center',
            justifyContent: alignItemsMap[layout.horizontalAlign] || 'flex-start',
            ['--intro-overlap' as string]: `${layout.overlapPx}px`,
          }}
        >
          {/* Image Column */}
          {(imgUrl || editable) && (
            <div
              onClick={(e) => select('image', e)}
              className={`wk-evt-intro-media-wrap ${editable ? 'wk-evt-editable-target' : ''} ${
                editable && selectedTarget === `${targetPrefix}:image` ? 'is-selected' : ''
              }`}
              style={{
                width: `${image.widthPercent || layout.imageWidthPercent}%`,
                marginLeft: image.align === 'center' || image.align === 'right' ? 'auto' : undefined,
                marginRight: image.align === 'center' ? 'auto' : undefined,
              }}
            >
              {editable && selectedTarget === `${targetPrefix}:image` && (
                <span className="wk-evt-target-badge">{targetPrefix === 'about' ? 'About Image' : 'Intro Image'}</span>
              )}
              <div
                className="wk-evt-intro-media-accent"
                style={{ borderRadius: `${image.borderRadius}px` }}
              />
              <div
                className="wk-evt-intro-media-frame"
                style={{
                  height: image.aspectRatio === 'auto' ? `${image.heightPx}px` : 'auto',
                  aspectRatio: image.aspectRatio === 'auto' ? undefined : image.aspectRatio,
                  borderRadius: `${image.borderRadius}px`,
                }}
              >
                {imgUrl ? (
                  <img
                    src={imgUrl}
                    alt={image.alt || event.name}
                    style={{
                      objectFit: image.fit,
                      objectPosition: `${image.cropX}% ${image.cropY}%`,
                      transform: `scale(${image.cropZoom})`,
                      transformOrigin: `${image.cropX}% ${image.cropY}%`,
                    }}
                  />
                ) : (
                  <div className="wk-evt-intro-media-empty">
                    <ImageIcon size={28} />
                    <span>Click to upload or select an event image</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Overlapping Light Content Panel */}
          <div
            onClick={(e) => select('layout', e)}
            className={`wk-evt-intro-panel ${editable ? 'wk-evt-editable-target' : ''} ${
              editable && selectedTarget === `${targetPrefix}:layout` ? 'is-selected' : ''
            }`}
            style={{
              background: layout.panelBackground || '#F8FAFC',
              padding: `${layout.panelPaddingPx}px`,
              width: `${layout.contentWidthPercent}%`,
              marginLeft: imgUrl || editable ? (isImgRight ? 0 : `-${layout.overlapPx}px`) : 0,
              marginRight: imgUrl || editable ? (isImgRight ? `-${layout.overlapPx}px` : 0) : 0,
            }}
          >
            {editable && selectedTarget === `${targetPrefix}:layout` && (
              <span className="wk-evt-target-badge">Content Panel</span>
            )}

            {/* Heading */}
            <h2
              onClick={(e) => select('heading', e)}
              className={`wk-evt-intro-heading ${editable ? 'wk-evt-editable-target' : ''} ${
                editable && selectedTarget === `${targetPrefix}:heading` ? 'is-selected' : ''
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
                marginLeft: heading.align === 'center' || heading.align === 'right' ? 'auto' : undefined,
                marginRight: heading.align === 'center' ? 'auto' : undefined,
              }}
            >
              {editable && selectedTarget === `${targetPrefix}:heading` && (
                <span className="wk-evt-target-badge">Heading</span>
              )}
              {heading.text || (targetPrefix === 'about' ? `About ${event.name}` : `Webkorps is Ready for ${event.name}`)}
            </h2>

            {/* Multiple Paragraphs */}
            <div className="wk-evt-intro-paragraphs">
              {paragraphs.map((p, idx) => {
                const targetKey = `para:${p.id}`;
                return (
                  <p
                    key={p.id}
                    onClick={(e) => select(targetKey, e)}
                    className={`wk-evt-intro-paragraph ${editable ? 'wk-evt-editable-target' : ''} ${
                      editable && selectedTarget === `${targetPrefix}:${targetKey}` ? 'is-selected' : ''
                    }`}
                    style={{
                      fontSize: `${p.fontSize}px`,
                      fontWeight: Number(p.fontWeight),
                      lineHeight: p.lineHeight,
                      color: p.color || '#475569',
                      textAlign: p.align,
                    }}
                  >
                    {editable && selectedTarget === `${targetPrefix}:${targetKey}` && (
                      <span className="wk-evt-target-badge">Paragraph {idx + 1}</span>
                    )}
                    {renderFormattedText(p.text)}
                  </p>
                );
              })}
            </div>

            {/* Primary CTA */}
            <div
              className="wk-evt-intro-cta-wrap"
              style={{ justifyContent: justifyMap[cta.align] || 'flex-start' }}
            >
              <a
                href={ctaHref}
                target={ctaTarget}
                rel={ctaRel}
                onClick={(e) => {
                  if (editable || isPreview) {
                    e.preventDefault();
                    select('cta', e);
                  }
                }}
                className={`wk-evt-intro-cta ${editable ? 'wk-evt-editable-target' : ''} ${
                  editable && selectedTarget === `${targetPrefix}:cta` ? 'is-selected' : ''
                }`}
                style={{
                  background: cta.bgColor || '#1887C9',
                  color: cta.textColor || '#FFFFFF',
                  fontSize: `${cta.fontSize}px`,
                  fontWeight: Number(cta.fontWeight),
                  padding: `${cta.paddingY}px ${cta.paddingX}px`,
                  borderRadius: `${cta.borderRadius}px`,
                  width: cta.width === 'full' ? '100%' : 'auto',
                }}
              >
                {editable && selectedTarget === `${targetPrefix}:cta` && (
                  <span className="wk-evt-target-badge">CTA Button</span>
                )}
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
