'use client';

import React from 'react';
import type { CmsTechnology, TechnologyWhyChooseCardConfig } from '@/lib/cms/types';
import './TechnologyWhyChooseSection.css';

interface TechnologyWhyChooseSectionProps {
  tech: CmsTechnology;
  isPreview?: boolean;
  editable?: boolean;
  selectedTarget?: string | null;
  onSelectTarget?: (target: string) => void;
}

const SHADOW_MAP: Record<TechnologyWhyChooseCardConfig['shadow'], string> = {
  none: 'none',
  sm: '0 4px 12px rgba(15, 23, 42, 0.04)',
  md: '0 12px 32px rgba(15, 23, 42, 0.06)',
  lg: '0 20px 44px rgba(15, 23, 42, 0.1)',
};

export function TechnologyWhyChooseSection({
  tech,
  isPreview = false,
  editable = false,
  selectedTarget = null,
  onSelectTarget,
}: TechnologyWhyChooseSectionProps) {
  const cfg = tech.whyChooseConfig;
  if (!cfg || !cfg.visible) return null;

  const visibleCards = (cfg.cards || []).filter((c) => c.visible);
  if (visibleCards.length === 0 && !editable) return null;

  const { header, layout } = cfg;

  const select = (target: string, e: React.MouseEvent) => {
    if (!editable || !onSelectTarget) return;
    e.stopPropagation();
    onSelectTarget(target);
  };

  const cols =
    layout.preset === '1-col'
      ? 1
      : layout.preset === '2-col'
      ? 2
      : layout.preset === '4-col'
      ? 4
      : layout.columns || 3;

  const justifyMap = {
    center: 'center',
    start: 'flex-start',
    end: 'flex-end',
  } as const;

  const contentAlignMap = {
    start: 'flex-start',
    center: 'center',
    end: 'flex-end',
  } as const;

  const renderHeading = () => {
    const text = header.headingText || `Why Choose Webkorps for ${tech.name} Development?`;
    const hl = header.highlightedText?.trim();
    if (!hl || !text.includes(hl)) return text;
    const idx = text.indexOf(hl);
    return (
      <>
        {text.slice(0, idx)}
        <span style={{ color: header.highlightColor || '#1887C9' }}>{hl}</span>
        {text.slice(idx + hl.length)}
      </>
    );
  };

  return (
    <section
      className="wk-techwc-section"
      style={{
        background: layout.bgColor || '#F8FAFC',
        paddingTop: `${layout.paddingTopPx}px`,
        paddingBottom: `${layout.paddingBottomPx}px`,
      }}
    >
      <div
        className="wk-techwc-inner"
        style={{ maxWidth: `${layout.containerMaxWidthPx}px` }}
      >
        <div
          className="wk-techwc-header"
          style={{
            marginBottom: `${layout.headerToCardsGapPx}px`,
            textAlign: header.align,
          }}
        >
          <h2
            onClick={(e) => select('why_choose:header', e)}
            className={`wk-techwc-heading ${editable ? 'wk-evt-editable-target' : ''} ${
              editable && selectedTarget === 'why_choose:header' ? 'is-selected' : ''
            }`}
            style={{
              fontFamily: header.fontFamily === 'inherit' ? 'inherit' : header.fontFamily,
              fontSize: `${header.fontSize}px`,
              fontWeight: Number(header.fontWeight),
              lineHeight: header.lineHeight,
              letterSpacing: `${header.letterSpacing}px`,
              color: header.color || '#0F172A',
              textAlign: header.align,
              maxWidth: `${header.maxWidthPx}px`,
              marginLeft: header.align === 'center' || header.align === 'right' ? 'auto' : undefined,
              marginRight: header.align === 'center' ? 'auto' : undefined,
            }}
          >
            {renderHeading()}
          </h2>

          {header.subtitle && (
            <p
              onClick={(e) => select('why_choose:subtitle', e)}
              className={`wk-techwc-subtitle ${editable ? 'wk-evt-editable-target' : ''} ${
                editable && selectedTarget === 'why_choose:subtitle' ? 'is-selected' : ''
              }`}
              style={{
                fontFamily: header.subtitleFontFamily === 'inherit' ? 'inherit' : header.subtitleFontFamily,
                fontSize: `${header.subtitleFontSize}px`,
                fontWeight: Number(header.subtitleFontWeight),
                lineHeight: header.subtitleLineHeight,
                color: header.subtitleColor || '#475569',
                textAlign: header.subtitleAlign,
                maxWidth: `${header.subtitleMaxWidthPx}px`,
                marginLeft: header.subtitleAlign === 'center' || header.subtitleAlign === 'right' ? 'auto' : undefined,
                marginRight: header.subtitleAlign === 'center' ? 'auto' : undefined,
              }}
            >
              {header.subtitle}
            </p>
          )}
        </div>

        <div
          onClick={(e) => select('why_choose:layout', e)}
          className={`wk-techwc-grid ${editable ? 'wk-evt-editable-target' : ''} ${
            editable && selectedTarget === 'why_choose:layout' ? 'is-selected' : ''
          }`}
          style={{
            ['--wc-cols' as string]: cols,
            columnGap: `${layout.cardGapPx}px`,
            rowGap: `${layout.rowGapPx}px`,
            justifyContent: justifyMap[layout.justifyContent] || 'center',
          }}
        >
          {visibleCards.map((card) => {
            const targetKey = `why_choose:card:${card.id}`;
            const cardStyle: React.CSSProperties = {
              background: card.bgColor || '#FFFFFF',
              padding: `${card.paddingPx}px`,
              minHeight: `${card.minHeightPx}px`,
              borderRadius: `${card.borderRadius}px`,
              borderLeftWidth: `${card.leftBorderWidth}px`,
              borderLeftColor: card.borderColor || '#1887C9',
              boxShadow: SHADOW_MAP[card.shadow] || SHADOW_MAP.md,
              textAlign: card.textAlign,
              justifyContent: contentAlignMap[card.contentAlign] || 'center',
              ...(card.widthPx > 0 ? { width: `${card.widthPx}px` } : {}),
            };

            const content = (
              <>
                <h3
                  className="wk-techwc-card-title"
                  style={{
                    fontFamily: card.titleFontFamily === 'inherit' ? 'inherit' : card.titleFontFamily,
                    fontSize: `${card.titleFontSize}px`,
                    fontWeight: Number(card.titleFontWeight),
                    color: card.titleColor || '#0F172A',
                  }}
                >
                  {card.title}
                </h3>
                <p
                  className="wk-techwc-card-desc"
                  style={{
                    fontFamily: card.descFontFamily === 'inherit' ? 'inherit' : card.descFontFamily,
                    fontSize: `${card.descFontSize}px`,
                    fontWeight: Number(card.descFontWeight),
                    color: card.descColor || '#475569',
                    lineHeight: card.lineHeight,
                  }}
                >
                  {card.description}
                </p>
              </>
            );

            if (card.url && !isPreview && !editable) {
              return (
                <a key={card.id} href={card.url} className="wk-techwc-card" style={cardStyle}>
                  {content}
                </a>
              );
            }

            return (
              <div
                key={card.id}
                onClick={(e) => select(targetKey, e)}
                className={`wk-techwc-card ${editable ? 'wk-evt-editable-target' : ''} ${
                  editable && selectedTarget === targetKey ? 'is-selected' : ''
                }`}
                style={cardStyle}
              >
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
