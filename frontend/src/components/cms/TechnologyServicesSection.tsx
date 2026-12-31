'use client';

import React, { useEffect, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import type { CmsTechnology } from '@/lib/cms/types';
import './TechnologyServicesSection.css';

interface TechnologyServicesSectionProps {
  tech: CmsTechnology;
  editable?: boolean;
  selectedTarget?: string | null;
  onSelectTarget?: (target: string) => void;
}

export function TechnologyServicesSection({
  tech,
  editable = false,
  selectedTarget = null,
  onSelectTarget,
}: TechnologyServicesSectionProps) {
  const cfg = tech.servicesConfig;
  const visibleItems = (cfg?.items || []).filter((i) => i.visible);

  const [openIds, setOpenIds] = useState<string[]>(() => {
    const def = cfg?.defaultOpenId;
    if (def && visibleItems.some((i) => i.id === def)) return [def];
    return visibleItems[0] ? [visibleItems[0].id] : [];
  });

  useEffect(() => {
    if (cfg?.defaultOpenId && visibleItems.some((i) => i.id === cfg.defaultOpenId)) {
      setOpenIds((prev) => (prev.length === 0 ? [cfg.defaultOpenId] : prev));
    }
  }, [cfg?.defaultOpenId, visibleItems]);

  if (!cfg || !cfg.visible) return null;
  if (visibleItems.length === 0 && !editable) return null;

  const { header, style, layout } = cfg;

  const select = (target: string, e: React.MouseEvent) => {
    if (!editable || !onSelectTarget) return;
    e.stopPropagation();
    onSelectTarget(target);
  };

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (cfg.allowMultipleOpen) {
        return isOpen ? prev.filter((x) => x !== id) : [...prev, id];
      }
      return isOpen ? [] : [id];
    });
  };

  const renderHeading = () => {
    const text = header.headingText || `Our ${tech.name} Development Services`;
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
      className="wk-techsrv-section"
      style={{ background: layout.bgColor || '#FFFFFF' }}
    >
      {/* Full-Width Header Band */}
      <div
        className="wk-techsrv-header-band"
        style={{
          background: header.headerBg || '#F8FAFC',
          paddingTop: `${header.headerPaddingY}px`,
          paddingBottom: `${header.headerPaddingY}px`,
        }}
      >
        <div
          className="wk-techsrv-inner"
          style={{ maxWidth: `${layout.containerMaxWidthPx}px` }}
        >
          <h2
            onClick={(e) => select('services:header', e)}
            className={`wk-techsrv-heading ${editable ? 'wk-evt-editable-target' : ''} ${
              editable && selectedTarget === 'services:header' ? 'is-selected' : ''
            }`}
            style={{
              fontFamily: header.fontFamily === 'inherit' ? 'inherit' : header.fontFamily,
              fontSize: `${header.fontSize}px`,
              fontWeight: Number(header.fontWeight),
              lineHeight: header.lineHeight,
              color: header.color || '#0F172A',
            }}
          >
            {renderHeading()}
          </h2>

          {header.subtitle && (
            <p
              onClick={(e) => select('services:subtitle', e)}
              className={`wk-techsrv-subtitle ${editable ? 'wk-evt-editable-target' : ''} ${
                editable && selectedTarget === 'services:subtitle' ? 'is-selected' : ''
              }`}
              style={{
                fontSize: `${header.subtitleFontSize}px`,
                fontWeight: Number(header.subtitleFontWeight),
                lineHeight: header.subtitleLineHeight,
                color: header.subtitleColor || '#475569',
              }}
            >
              {header.subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Full-Width Vertical Accordion List */}
      <div
        className="wk-techsrv-inner"
        style={{
          maxWidth: `${layout.containerMaxWidthPx}px`,
          paddingTop: `${layout.accordionTopPx}px`,
          paddingBottom: `${layout.accordionBottomPx}px`,
        }}
      >
        <div
          className="wk-techsrv-list"
          style={{ gap: `${style.itemSpacingPx}px` }}
        >
          {visibleItems.map((item, idx) => {
            const isOpen = openIds.includes(item.id);
            const targetKey = `services:item:${item.id}`;
            const panelId = `techsrv-panel-${item.id}`;
            return (
              <div
                key={item.id}
                onClick={(e) => editable && select(targetKey, e)}
                className={`wk-techsrv-item ${editable ? 'wk-evt-editable-target' : ''} ${
                  editable && selectedTarget === targetKey ? 'is-selected' : ''
                }`}
                style={{
                  borderTopWidth: `${style.dividerThickness}px`,
                  borderTopColor: style.dividerColor || '#E2E8F0',
                  borderBottomWidth: idx === visibleItems.length - 1 ? `${style.dividerThickness}px` : 0,
                  borderBottomColor: style.dividerColor || '#E2E8F0',
                }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="wk-techsrv-trigger"
                  style={{
                    minHeight: `${style.itemMinHeightPx}px`,
                    paddingTop: `${style.itemPaddingY}px`,
                    paddingBottom: isOpen ? `${Math.max(8, style.expandedTopGapPx)}px` : `${style.itemPaddingY}px`,
                    paddingLeft: `${style.itemPaddingX}px`,
                    paddingRight: `${style.itemPaddingX}px`,
                  }}
                >
                  <span className="wk-techsrv-title-col">
                    <span
                      className="wk-techsrv-title"
                      style={{
                        fontFamily: style.titleFontFamily === 'inherit' ? 'inherit' : style.titleFontFamily,
                        fontSize: `${style.titleFontSize}px`,
                        fontWeight: Number(style.titleFontWeight),
                        color: isOpen ? style.expandedTitleColor || '#0F172A' : style.titleColor || '#0F172A',
                      }}
                    >
                      {item.title}
                    </span>
                  </span>

                  <span
                    className="wk-techsrv-icon-box"
                    style={{
                      width: `${style.iconWidthPx}px`,
                      height: `${style.iconHeightPx}px`,
                      background: style.iconBg || '#F1F5F9',
                      color: style.iconColor || '#0F172A',
                    }}
                  >
                    {isOpen ? (
                      <Minus size={style.iconSize} strokeWidth={2} />
                    ) : (
                      <Plus size={style.iconSize} strokeWidth={2} />
                    )}
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  className={`wk-techsrv-panel ${isOpen ? 'is-open' : ''}`}
                >
                  <div className="wk-techsrv-panel-inner">
                    <p
                      className="wk-techsrv-desc"
                      style={{
                        fontSize: `${style.descFontSize}px`,
                        fontWeight: Number(style.descFontWeight),
                        lineHeight: style.descLineHeight,
                        color: style.descColor || '#475569',
                        paddingBottom: `${style.itemPaddingY}px`,
                        paddingLeft: `${style.itemPaddingX}px`,
                      }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
