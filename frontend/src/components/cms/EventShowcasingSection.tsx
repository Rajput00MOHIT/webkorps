'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import type { CmsEvent } from '@/lib/cms/types';
import './EventShowcasingSection.css';

interface EventShowcasingSectionProps {
  event: CmsEvent;
  isPreview?: boolean;
  editable?: boolean;
  selectedTarget?: string | null;
  onSelectTarget?: (target: string) => void;
}

export function EventShowcasingSection({
  event,
  isPreview = false,
  editable = false,
  selectedTarget = null,
  onSelectTarget,
}: EventShowcasingSectionProps) {
  const cfg = event.showcasingConfig;
  const visibleItems = (cfg?.items || []).filter((i) => i.visible);
  const [activeId, setActiveId] = useState<string>(visibleItems[0]?.id || '');

  useEffect(() => {
    if (!visibleItems.some((i) => i.id === activeId)) {
      setActiveId(visibleItems[0]?.id || '');
    }
  }, [visibleItems, activeId]);

  if (!cfg || !cfg.visible) {
    return null;
  }
  if (visibleItems.length === 0 && !editable) {
    return null;
  }

  const { header, list, layout } = cfg;
  const activeItem = visibleItems.find((i) => i.id === activeId) || visibleItems[0];
  const activeImg = activeItem?.image;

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

  const allowClick = layout.interactionMode === 'click' || layout.interactionMode === 'both';
  const allowHover = layout.interactionMode === 'hover' || layout.interactionMode === 'both';

  return (
    <section
      className="wk-evt-sc-section"
      style={{
        background: layout.backgroundColor || '#FFFFFF',
        paddingTop: `${layout.paddingTopPx}px`,
        paddingBottom: `${layout.paddingBottomPx}px`,
      }}
    >
      <div
        className="wk-evt-sc-inner"
        style={{ maxWidth: `${layout.containerMaxWidthPx}px` }}
      >
        <div
          className="wk-evt-sc-header"
          style={{
            textAlign: header.align,
            marginBottom: `${header.bottomSpacingPx}px`,
            marginLeft: header.align === 'center' || header.align === 'right' ? 'auto' : undefined,
            marginRight: header.align === 'center' ? 'auto' : undefined,
          }}
        >
          <h2
            onClick={(e) => select('showcasing:header', e)}
            className={`wk-evt-sc-title ${editable ? 'wk-evt-editable-target' : ''} ${
              editable && selectedTarget === 'showcasing:header' ? 'is-selected' : ''
            }`}
            style={{
              fontFamily: header.fontFamily === 'inherit' ? 'inherit' : header.fontFamily,
              fontSize: `${header.fontSize}px`,
              fontWeight: Number(header.fontWeight),
              lineHeight: header.lineHeight,
              textAlign: header.align,
            }}
          >
            {editable && selectedTarget === 'showcasing:header' && (
              <span className="wk-evt-target-badge">Showcasing Heading</span>
            )}
            {header.headingPrefix}{' '}
            <span style={{ color: header.highlightColor || '#1887C9' }}>
              {header.highlightedText || `Showcasing at ${event.name}`}
            </span>
          </h2>

          {header.subtitle && (
            <p
              onClick={(e) => select('showcasing:subtitle', e)}
              className={`wk-evt-sc-subtitle ${editable ? 'wk-evt-editable-target' : ''} ${
                editable && selectedTarget === 'showcasing:subtitle' ? 'is-selected' : ''
              }`}
              style={{
                fontSize: `${header.subtitleFontSize}px`,
                color: header.subtitleColor || '#475569',
                textAlign: header.align,
              }}
            >
              {editable && selectedTarget === 'showcasing:subtitle' && (
                <span className="wk-evt-target-badge">Subtitle</span>
              )}
              {header.subtitle}
            </p>
          )}
        </div>

        <div
          onClick={(e) => select('showcasing:layout', e)}
          className={`wk-evt-sc-grid ${editable ? 'wk-evt-editable-target' : ''} ${
            editable && selectedTarget === 'showcasing:layout' ? 'is-selected' : ''
          }`}
          style={{
            gap: `${layout.columnGapPx}px`,
            alignItems: alignItemsMap[layout.verticalAlign] || 'flex-start',
          }}
        >
          {editable && selectedTarget === 'showcasing:layout' && (
            <span className="wk-evt-target-badge">Showcasing Layout</span>
          )}

          {/* Left Column — Interactive Service List */}
          <div
            className="wk-evt-sc-list"
            style={{
              width: `${layout.leftColumnPercent}%`,
              gap: `${list.itemSpacingPx}px`,
            }}
          >
            {visibleItems.map((item, idx) => {
              const isActive = activeItem?.id === item.id;
              const targetKey = `showcasing:item:${item.id}`;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={(e) => {
                    if (allowClick || editable) {
                      setActiveId(item.id);
                    }
                    if (editable) {
                      select(targetKey, e);
                    }
                  }}
                  onMouseEnter={() => {
                    if (allowHover) {
                      setActiveId(item.id);
                    }
                  }}
                  className={`wk-evt-sc-item ${isActive ? 'is-active' : ''} ${
                    editable ? 'wk-evt-editable-target' : ''
                  } ${editable && selectedTarget === targetKey ? 'is-selected' : ''}`}
                  style={{
                    fontSize: `${list.fontSize}px`,
                    fontWeight: Number(list.fontWeight),
                    color: list.textColor || '#0F172A',
                    borderTopWidth: `${list.dividerThickness}px`,
                    borderTopColor: list.dividerColor || '#E2E8F0',
                    borderBottomWidth: idx === visibleItems.length - 1 ? `${list.dividerThickness}px` : 0,
                    borderBottomColor: list.dividerColor || '#E2E8F0',
                    paddingTop: `${list.itemPaddingY}px`,
                    paddingBottom: `${list.itemPaddingY}px`,
                    ['--sc-active-color' as string]: list.activeColor || '#1887C9',
                    ['--sc-hover-color' as string]: list.hoverColor || '#1582C6',
                  }}
                >
                  {editable && selectedTarget === targetKey && (
                    <span className="wk-evt-target-badge">Service {idx + 1}</span>
                  )}
                  <div className="wk-evt-sc-item-head">
                    <span>{item.title}</span>
                    {item.url && !isPreview && !editable && (
                      <a
                        href={item.url}
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Explore ${item.title}`}
                        style={{ color: 'inherit', display: 'inline-flex', opacity: isActive ? 1 : 0.45 }}
                      >
                        <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column — Dynamic Image Display */}
          <div
            onClick={(e) => activeItem && select(`showcasing:item:${activeItem.id}`, e)}
            className={`wk-evt-sc-media-col ${editable ? 'wk-evt-editable-target' : ''}`}
          >
            <div
              className="wk-evt-sc-media-frame"
              style={{
                width: `${activeImg?.widthPercent || 100}%`,
                height: activeImg?.aspectRatio === 'auto' ? `${activeImg.heightPx}px` : 'auto',
                aspectRatio: activeImg?.aspectRatio === 'auto' ? undefined : activeImg?.aspectRatio,
                borderRadius: `${activeImg?.borderRadius ?? 4}px`,
              }}
            >
              {activeImg?.url ? (
                <img
                  key={activeItem.id}
                  src={activeImg.url}
                  alt={activeImg.alt || activeItem.title}
                  style={{
                    objectFit: activeImg.fit,
                    objectPosition: `${activeImg.cropX}% ${activeImg.cropY}%`,
                    transform: `scale(${activeImg.cropZoom})`,
                    transformOrigin: `${activeImg.cropX}% ${activeImg.cropY}%`,
                  }}
                />
              ) : (
                <div className="wk-evt-sc-media-empty">
                  <ImageIcon size={28} />
                  <span>
                    {editable
                      ? `Upload or select an image for "${activeItem?.title || 'Service'}"`
                      : activeItem?.title || 'Service Showcase'}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
