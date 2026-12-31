'use client';

import React from 'react';
import type { CmsTechnology, TechnologyBenefitLayoutPreset } from '@/lib/cms/types';
import './TechnologyBenefitsSection.css';

interface TechnologyBenefitsSectionProps {
  tech: CmsTechnology;
  editable?: boolean;
  selectedTarget?: string | null;
  onSelectTarget?: (target: string) => void;
}

export function TechnologyBenefitsSection({
  tech,
  editable = false,
  selectedTarget = null,
  onSelectTarget,
}: TechnologyBenefitsSectionProps) {
  const cfg = tech.benefitsConfig;
  if (!cfg || !cfg.visible) return null;

  const visibleItems = (cfg.items || []).filter((item) => item.visible);
  if (visibleItems.length === 0 && !editable) return null;

  const { header, typography, layout } = cfg;

  const select = (target: string, e: React.MouseEvent) => {
    if (!editable || !onSelectTarget) return;
    e.stopPropagation();
    onSelectTarget(target);
  };

  const renderHeading = () => {
    const text = header.headingText || `Benefits of ${tech.name}`;
    const hl = (header.highlightedText || '').trim();
    if (!hl) return text;
    const idx = text.toLowerCase().indexOf(hl.toLowerCase());
    if (idx === -1) return text;
    return (
      <>
        {text.slice(0, idx)}
        <span style={{ color: header.highlightColor || '#1887C9' }}>
          {text.slice(idx, idx + hl.length)}
        </span>
        {text.slice(idx + hl.length)}
      </>
    );
  };

  const justifyContentMap = {
    left: 'flex-start',
    center: 'center',
    right: 'flex-end',
  } as const;

  const resolveRowLayout = (
    override: 'inherit' | TechnologyBenefitLayoutPreset,
    idx: number
  ): 'text-left' | 'image-left' | 'text-only' => {
    const effective = override === 'inherit' ? layout.preset : override;
    if (effective === 'text-only') return 'text-only';
    if (effective === 'text-left') return 'text-left';
    if (effective === 'image-left') return 'image-left';
    return idx % 2 === 0 ? 'text-left' : 'image-left';
  };

  const alignItemsMap = {
    start: 'start',
    center: 'center',
    end: 'end',
  } as const;

  return (
    <section
      id="technology-benefits"
      onClick={(e) => select('benefits:layout', e)}
      className={`wk-techben-section ${editable ? 'wk-evt-editable-target' : ''} ${
        editable && selectedTarget === 'benefits:layout' ? 'is-selected' : ''
      }`}
      style={{
        background: layout.bgColor || '#F8FAFC',
        paddingTop: `${layout.paddingTopPx}px`,
        paddingBottom: `${layout.paddingBottomPx}px`,
      }}
    >
      <div
        className="wk-techben-inner"
        style={{ maxWidth: `${layout.containerMaxWidthPx}px` }}
      >
        <div
          className="wk-techben-header"
          style={{
            marginBottom: `${layout.headerToListGapPx}px`,
            textAlign: header.align,
          }}
        >
          <h2
            onClick={(e) => select('benefits:header', e)}
            className={`wk-techben-heading ${editable ? 'wk-evt-editable-target' : ''} ${
              editable && selectedTarget === 'benefits:header' ? 'is-selected' : ''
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
              onClick={(e) => select('benefits:subtitle', e)}
              className={`wk-techben-subtitle ${editable ? 'wk-evt-editable-target' : ''} ${
                editable && selectedTarget === 'benefits:subtitle' ? 'is-selected' : ''
              }`}
              style={{
                fontFamily:
                  header.subtitleFontFamily === 'inherit' ? 'inherit' : header.subtitleFontFamily,
                fontSize: `${header.subtitleFontSize}px`,
                fontWeight: Number(header.subtitleFontWeight),
                lineHeight: header.subtitleLineHeight,
                color: header.subtitleColor || '#64748B',
                textAlign: header.subtitleAlign,
                maxWidth: `${header.subtitleMaxWidthPx}px`,
                marginLeft:
                  header.subtitleAlign === 'center' || header.subtitleAlign === 'right'
                    ? 'auto'
                    : undefined,
                marginRight: header.subtitleAlign === 'center' ? 'auto' : undefined,
              }}
            >
              {header.subtitle}
            </p>
          )}
        </div>

        <div className="wk-techben-list" style={{ gap: `${layout.rowGapPx}px` }}>
          {visibleItems.map((item, idx) => {
            const rowMode = resolveRowLayout(item.layoutOverride, idx);
            const isImageLeft = rowMode === 'image-left';
            const leftFr = isImageLeft
              ? `${layout.imageColumnWidthPercent}fr`
              : `${layout.textColumnWidthPercent}fr`;
            const rightFr = isImageLeft
              ? `${layout.textColumnWidthPercent}fr`
              : `${layout.imageColumnWidthPercent}fr`;
            const itemTarget = `benefits:item:${item.id}`;
            const imgTarget = `benefits:image:${item.id}`;
            const img = item.image;

            return (
              <div
                key={item.id}
                className={`wk-techben-row is-${rowMode}`}
                style={
                  {
                    '--wk-ben-left-fr': leftFr,
                    '--wk-ben-right-fr': rightFr,
                    gap: `${layout.columnGapPx}px`,
                    alignItems: alignItemsMap[layout.verticalAlign] || 'center',
                  } as React.CSSProperties
                }
              >
                <div
                  onClick={(e) => select(itemTarget, e)}
                  className={`wk-techben-text-col ${editable ? 'wk-evt-editable-target' : ''} ${
                    editable && selectedTarget === itemTarget ? 'is-selected' : ''
                  }`}
                >
                  <h3
                    className="wk-techben-title"
                    style={{
                      fontFamily:
                        typography.titleFontFamily === 'inherit'
                          ? 'inherit'
                          : typography.titleFontFamily,
                      fontSize: `${typography.titleFontSize}px`,
                      fontWeight: Number(typography.titleFontWeight),
                      lineHeight: typography.titleLineHeight,
                      color: typography.titleColor || '#0F172A',
                      maxWidth: `${typography.titleMaxWidthPx}px`,
                    }}
                  >
                    {item.title}
                  </h3>
                  {item.description && (
                    <p
                      className="wk-techben-desc"
                      style={{
                        fontFamily:
                          typography.descFontFamily === 'inherit'
                            ? 'inherit'
                            : typography.descFontFamily,
                        fontSize: `${typography.descFontSize}px`,
                        fontWeight: Number(typography.descFontWeight),
                        lineHeight: typography.descLineHeight,
                        color: typography.descColor || '#475569',
                        maxWidth: `${typography.descMaxWidthPx}px`,
                      }}
                    >
                      {item.description}
                    </p>
                  )}
                  {item.detailedDescription && (
                    <p
                      className="wk-techben-detail"
                      style={{ maxWidth: `${typography.descMaxWidthPx}px` }}
                    >
                      {item.detailedDescription}
                    </p>
                  )}
                </div>

                {rowMode !== 'text-only' && (
                  <div
                    onClick={(e) => select(imgTarget, e)}
                    className={`wk-techben-img-col ${editable ? 'wk-evt-editable-target' : ''} ${
                      editable && selectedTarget === imgTarget ? 'is-selected' : ''
                    }`}
                    style={{ justifyContent: justifyContentMap[img.align] || 'center' }}
                  >
                    {img.url ? (
                      <div
                        className="wk-techben-img-frame"
                        style={{
                          width: `${img.widthPercent}%`,
                          height: img.heightPx > 0 ? `${img.heightPx}px` : 'auto',
                          aspectRatio: img.aspectRatio !== 'auto' ? img.aspectRatio : undefined,
                          borderRadius: `${img.borderRadius}px`,
                        }}
                      >
                        <img
                          src={img.url}
                          alt={img.alt || item.title}
                          style={{
                            objectFit: img.fit || 'contain',
                            objectPosition: `${img.cropX}% ${img.cropY}%`,
                            transform: img.cropZoom !== 1 ? `scale(${img.cropZoom})` : undefined,
                            borderRadius: `${Math.max(0, img.borderRadius - 4)}px`,
                          }}
                        />
                      </div>
                    ) : editable ? (
                      <div className="wk-techben-img-placeholder">
                        Click to upload or select illustration for &ldquo;{item.title}&rdquo;
                      </div>
                    ) : null}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
