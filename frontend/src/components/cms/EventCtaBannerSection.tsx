'use client';

import React from 'react';
import { ArrowRight, ArrowUpRight, Calendar, ExternalLink, Image as ImageIcon } from 'lucide-react';
import type { CmsEvent, EventCtaBannerConfig } from '@/lib/cms/types';
import './EventCtaBannerSection.css';

interface EventCtaBannerSectionProps {
  event?: CmsEvent;
  configOverride?: EventCtaBannerConfig;
  isPreview?: boolean;
  editable?: boolean;
  selectedTarget?: string | null;
  onSelectTarget?: (target: string) => void;
}

function renderIcon(icon: EventCtaBannerConfig['cta']['icon']) {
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

export function EventCtaBannerSection({
  event,
  configOverride,
  isPreview = false,
  editable = false,
  selectedTarget = null,
  onSelectTarget,
}: EventCtaBannerSectionProps) {
  const cfg = configOverride ?? event?.ctaBannerConfig;
  if (!cfg || !cfg.visible) {
    return null;
  }

  const { cta, image, background, layout } = cfg;

  const select = (target: string, e: React.MouseEvent) => {
    if (!editable || !onSelectTarget) return;
    e.stopPropagation();
    onSelectTarget(target);
  };

  const bgStyle =
    background.type === 'solid'
      ? background.solidColor
      : `linear-gradient(${background.gradientAngle}deg, ${background.gradientStart} 0%, ${background.gradientMid} 52%, ${background.gradientEnd} 100%)`;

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

  const ctaHref = isPreview ? '#' : cta.url || event?.ctaUrl || '/contact-us';
  const ctaTarget = !isPreview && cta.openInNewTab ? '_blank' : undefined;
  const ctaRel = !isPreview && cta.openInNewTab ? 'noopener noreferrer' : undefined;

  return (
    <div className="wk-evt-ctab-outer">
      <section
        onClick={(e) => select('cta_banner:layout', e)}
        className={`wk-evt-ctab-section ${editable ? 'wk-evt-editable-target' : ''} ${
          editable && selectedTarget === 'cta_banner:layout' ? 'is-selected' : ''
        }`}
        style={{
          background: bgStyle,
          minHeight: `${layout.minHeightPx}px`,
          borderRadius: `${layout.borderRadius || 20}px`,
          paddingTop: `${layout.paddingY}px`,
          paddingBottom: `${layout.paddingY}px`,
        }}
      >
      {editable && selectedTarget === 'cta_banner:layout' && (
        <span className="wk-evt-target-badge">CTA Banner Layout & Background</span>
      )}

      <div
        className="wk-evt-ctab-inner"
        style={{
          maxWidth: `${layout.containerMaxWidthPx}px`,
          paddingLeft: `${layout.paddingX}px`,
          paddingRight: `${layout.paddingX}px`,
          alignItems: alignItemsMap[layout.verticalAlign] || 'center',
        }}
      >
        {/* Left Content Area */}
        <div
          className="wk-evt-ctab-content"
          style={{ width: `${layout.contentWidthPercent}%` }}
        >
          <h2
            onClick={(e) => select('cta_banner:heading', e)}
            className={`wk-evt-ctab-heading ${editable ? 'wk-evt-editable-target' : ''} ${
              editable && selectedTarget === 'cta_banner:heading' ? 'is-selected' : ''
            }`}
            style={{
              fontFamily: cfg.headingFontFamily === 'inherit' ? 'inherit' : cfg.headingFontFamily,
              fontSize: `${cfg.headingFontSize}px`,
              fontWeight: Number(cfg.headingFontWeight),
              lineHeight: cfg.headingLineHeight,
              letterSpacing: `${cfg.headingLetterSpacing}px`,
              color: cfg.headingColor || '#FFFFFF',
              maxWidth: `${cfg.headingMaxWidthPx}px`,
              textAlign: cfg.headingAlign,
              marginLeft: cfg.headingAlign === 'center' || cfg.headingAlign === 'right' ? 'auto' : undefined,
              marginRight: cfg.headingAlign === 'center' ? 'auto' : undefined,
            }}
          >
            {editable && selectedTarget === 'cta_banner:heading' && (
              <span className="wk-evt-target-badge">Banner Heading</span>
            )}
            {cfg.headingPrefix}{' '}
            <span style={{ color: cfg.highlightColor || cfg.headingColor || '#FFFFFF' }}>
              {cfg.highlightedText || (event ? `${event.name}!` : '')}
            </span>
          </h2>

          {cfg.description && (
            <p
              onClick={(e) => select('cta_banner:description', e)}
              className={`wk-evt-ctab-desc ${editable ? 'wk-evt-editable-target' : ''} ${
                editable && selectedTarget === 'cta_banner:description' ? 'is-selected' : ''
              }`}
              style={{
                fontFamily: cfg.descFontFamily === 'inherit' ? 'inherit' : cfg.descFontFamily,
                fontSize: `${cfg.descFontSize}px`,
                fontWeight: Number(cfg.descFontWeight),
                lineHeight: cfg.descLineHeight,
                color: cfg.descColor || '#F0F9FF',
                maxWidth: `${cfg.descMaxWidthPx}px`,
                textAlign: cfg.descAlign,
                marginLeft: cfg.descAlign === 'center' || cfg.descAlign === 'right' ? 'auto' : undefined,
                marginRight: cfg.descAlign === 'center' ? 'auto' : undefined,
              }}
            >
              {editable && selectedTarget === 'cta_banner:description' && (
                <span className="wk-evt-target-badge">Banner Description</span>
              )}
              {cfg.description}
            </p>
          )}

          <div
            className="wk-evt-ctab-btn-wrap"
            style={{ justifyContent: justifyMap[cta.align] || 'flex-start' }}
          >
            <a
              href={ctaHref}
              target={ctaTarget}
              rel={ctaRel}
              onClick={(e) => {
                if (editable || isPreview) {
                  e.preventDefault();
                  select('cta_banner:cta', e);
                }
              }}
              className={`wk-evt-ctab-btn ${editable ? 'wk-evt-editable-target' : ''} ${
                editable && selectedTarget === 'cta_banner:cta' ? 'is-selected' : ''
              }`}
              style={{
                background: cta.bgColor || '#FFFFFF',
                color: cta.textColor || '#0D6EB8',
                fontSize: `${cta.fontSize}px`,
                fontWeight: Number(cta.fontWeight),
                padding: `${cta.paddingY}px ${cta.paddingX}px`,
                borderRadius: `${cta.borderRadius}px`,
                width: cta.width === 'full' ? '100%' : 'auto',
                height: cta.heightPx > 0 ? `${cta.heightPx}px` : 'auto',
              }}
            >
              {editable && selectedTarget === 'cta_banner:cta' && (
                <span className="wk-evt-target-badge">Banner CTA</span>
              )}
              {cta.showIcon && cta.iconPosition === 'left' && renderIcon(cta.icon)}
              <span>{cta.label || 'Schedule a meeting'}</span>
              {cta.showIcon && cta.iconPosition === 'right' && renderIcon(cta.icon)}
            </a>
          </div>
        </div>

        {/* Right Visual Area */}
        {(image.url || editable) && (
          <div
            onClick={(e) => select('cta_banner:image', e)}
            className={`wk-evt-ctab-media ${editable ? 'wk-evt-editable-target' : ''} ${
              editable && selectedTarget === 'cta_banner:image' ? 'is-selected' : ''
            }`}
            style={{ justifyContent: justifyMap[image.align] || 'flex-end' }}
          >
            {editable && selectedTarget === 'cta_banner:image' && (
              <span className="wk-evt-target-badge">Banner Illustration</span>
            )}
            {image.url ? (
              <img
                src={image.url}
                alt={image.alt || (event ? `Connect at ${event.name}` : 'Connect with Webkorps')}
                style={{
                  width: `${image.widthPx}px`,
                  height: `${image.heightPx}px`,
                  maxWidth: `${image.maxWidthPx}px`,
                  maxHeight: `${image.maxHeightPx}px`,
                  objectFit: image.fit,
                  transform: `translate(${image.posX}px, ${image.posY}px)`,
                }}
              />
            ) : (
              <div className="wk-evt-ctab-media-empty">
                <ImageIcon size={26} />
                <span>Upload illustration</span>
              </div>
            )}
          </div>
        )}
      </div>
      </section>
    </div>
  );
}
