'use client';

import React from 'react';
import type { CmsEvent, EventHighlightCardConfig } from '@/lib/cms/types';
import './EventHighlightsSection.css';

interface EventHighlightsSectionProps {
  event: CmsEvent;
  editable?: boolean;
  selectedTarget?: string | null;
  onSelectTarget?: (target: string) => void;
}

const SHADOW_MAP: Record<EventHighlightCardConfig['shadow'], string> = {
  none: 'none',
  sm: '0 4px 12px rgba(15, 23, 42, 0.04)',
  md: '0 12px 32px rgba(15, 23, 42, 0.06)',
  lg: '0 20px 44px rgba(15, 23, 42, 0.1)',
};

export function EventHighlightsSection({
  event,
  editable = false,
  selectedTarget = null,
  onSelectTarget,
}: EventHighlightsSectionProps) {
  const cfg = event.highlightsConfig;
  if (!cfg || !cfg.visible) {
    return null;
  }

  const { header, layout, cards } = cfg;
  const visibleCards = cards.filter((c) => c.visible);
  if (visibleCards.length === 0 && !editable) {
    return null;
  }

  const select = (target: string, e: React.MouseEvent) => {
    if (!editable || !onSelectTarget) return;
    e.stopPropagation();
    onSelectTarget(target);
  };

  const justifyMap = {
    center: 'center',
    start: 'flex-start',
    end: 'flex-end',
  } as const;

  const alignMap = {
    stretch: 'stretch',
    start: 'flex-start',
    center: 'center',
  } as const;

  const effectiveCols =
    layout.preset === '1-col'
      ? 1
      : layout.preset === '2-col'
      ? 2
      : layout.preset === '4-col'
      ? 4
      : layout.preset === '3-col' || layout.preset === '3-2-centered'
      ? layout.columns || 3
      : layout.columns || 3;

  return (
    <section
      className="wk-evt-hl-section"
      style={{
        paddingTop: `${layout.paddingTopPx}px`,
        paddingBottom: `${layout.paddingBottomPx}px`,
      }}
    >
      <div
        className="wk-evt-hl-inner"
        style={{ maxWidth: `${layout.containerMaxWidthPx}px` }}
      >
        <div
          className="wk-evt-hl-header"
          style={{
            textAlign: header.align,
            marginBottom: `${header.bottomSpacingPx}px`,
          }}
        >
          <h2
            onClick={(e) => select('highlights:header', e)}
            className={`wk-evt-hl-title ${editable ? 'wk-evt-editable-target' : ''} ${
              editable && selectedTarget === 'highlights:header' ? 'is-selected' : ''
            }`}
            style={{
              fontFamily: header.fontFamily === 'inherit' ? 'inherit' : header.fontFamily,
              fontSize: `${header.fontSize}px`,
              fontWeight: Number(header.fontWeight),
              lineHeight: header.lineHeight,
              textAlign: header.align,
            }}
          >
            {editable && selectedTarget === 'highlights:header' && (
              <span className="wk-evt-target-badge">Section Heading</span>
            )}
            {header.headingPrefix}{' '}
            <span style={{ color: header.highlightColor || '#1887C9' }}>
              {header.highlightedText || event.name}
            </span>
            {header.headingSuffix}
          </h2>

          {header.subtitle && (
            <p
              onClick={(e) => select('highlights:subtitle', e)}
              className={`wk-evt-hl-subtitle ${editable ? 'wk-evt-editable-target' : ''} ${
                editable && selectedTarget === 'highlights:subtitle' ? 'is-selected' : ''
              }`}
              style={{
                fontSize: `${header.subtitleFontSize}px`,
                fontWeight: Number(header.subtitleFontWeight),
                color: header.subtitleColor || '#475569',
                lineHeight: header.subtitleLineHeight,
                textAlign: header.align,
              }}
            >
              {editable && selectedTarget === 'highlights:subtitle' && (
                <span className="wk-evt-target-badge">Subtitle</span>
              )}
              {header.subtitle}
            </p>
          )}
        </div>

        <div
          onClick={(e) => select('highlights:layout', e)}
          className={`wk-evt-hl-grid ${editable ? 'wk-evt-editable-target' : ''} ${
            editable && selectedTarget === 'highlights:layout' ? 'is-selected' : ''
          }`}
          style={{
            ['--hl-cols' as string]: effectiveCols,
            ['--hl-col-gap' as string]: `${layout.cardGapPx}px`,
            columnGap: `${layout.cardGapPx}px`,
            rowGap: `${layout.rowGapPx}px`,
            justifyContent:
              layout.preset === '3-2-centered'
                ? 'center'
                : justifyMap[layout.justifyContent] || 'center',
            alignItems: alignMap[layout.alignItems] || 'stretch',
          }}
        >
          {editable && selectedTarget === 'highlights:layout' && (
            <span className="wk-evt-target-badge">Cards Grid Layout</span>
          )}
          {visibleCards.map((card, idx) => {
            const targetKey = `highlights:card:${card.id}`;
            return (
              <div
                key={card.id}
                onClick={(e) => select(targetKey, e)}
                className={`wk-evt-hl-card ${editable ? 'wk-evt-editable-target' : ''} ${
                  editable && selectedTarget === targetKey ? 'is-selected' : ''
                }`}
                style={{
                  background: card.bgColor || '#FFFFFF',
                  padding: `${card.paddingPx}px`,
                  borderRadius: `${card.borderRadius}px`,
                  borderLeft: `${card.leftBorderWidth}px solid ${card.borderColor || '#1887C9'}`,
                  boxShadow: SHADOW_MAP[card.shadow] || SHADOW_MAP.md,
                  minHeight: `${card.minHeightPx}px`,
                  textAlign: card.textAlign,
                  ...(card.widthPx > 0 ? { flex: `0 0 ${card.widthPx}px`, width: `${card.widthPx}px` } : {}),
                }}
              >
                {editable && selectedTarget === targetKey && (
                  <span className="wk-evt-target-badge">Card {idx + 1}</span>
                )}
                <h3
                  className="wk-evt-hl-card-title"
                  style={{
                    fontSize: `${card.titleFontSize}px`,
                    fontWeight: Number(card.titleFontWeight),
                    color: card.titleColor || '#0F172A',
                  }}
                >
                  {card.title}
                </h3>
                <p
                  className="wk-evt-hl-card-desc"
                  style={{
                    fontSize: `${card.descFontSize}px`,
                    fontWeight: Number(card.descFontWeight),
                    color: card.descColor || '#475569',
                    lineHeight: card.lineHeight,
                  }}
                >
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
