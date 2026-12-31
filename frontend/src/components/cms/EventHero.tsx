'use client';

import React, { useEffect, useState } from 'react';
import { AlertTriangle, Calendar, MapPin } from 'lucide-react';
import { HeroBackground } from '@/components/HeroBackground';
import type { CmsEvent, HeroImageConfig } from '@/lib/cms/types';
import './EventHero.css';

function formatEventDates(start?: string, end?: string): string {
  if (!start) return 'Dates TBA';
  const parse = (s: string) => new Date(`${s}T00:00:00`);
  const sDate = parse(start);
  if (isNaN(sDate.getTime())) return start;
  if (!end || end === start) {
    return sDate.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  const eDate = parse(end);
  if (isNaN(eDate.getTime())) return start;
  if (sDate.getFullYear() === eDate.getFullYear() && sDate.getMonth() === eDate.getMonth()) {
    const monthYear = sDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    return `${sDate.getDate()}–${eDate.getDate()} ${monthYear}`;
  }
  return `${sDate.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })} – ${eDate.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}`;
}

/**
 * Converts (dateStr YYYY-MM-DD, timeStr HH:mm, IANA timeZone) to an exact UTC epoch ms.
 */
export function getZonedTimestampMs(dateStr: string, timeStr: string, timeZone: string): number | null {
  if (!dateStr) return null;
  const [y, m, d] = dateStr.split('-').map(Number);
  const [hh, mm] = (timeStr || '09:00').split(':').map(Number);
  if (!y || !m || !d) return null;

  const utcGuess = Date.UTC(y, m - 1, d, isNaN(hh) ? 9 : hh, isNaN(mm) ? 0 : mm, 0);
  try {
    const fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: timeZone || 'UTC',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    const parts = Object.fromEntries(fmt.formatToParts(new Date(utcGuess)).map((p) => [p.type, p.value]));
    const zonedAsUtc = Date.UTC(
      Number(parts.year),
      Number(parts.month) - 1,
      Number(parts.day),
      Number(parts.hour === '24' ? '00' : parts.hour),
      Number(parts.minute),
      Number(parts.second)
    );
    const offsetMs = zonedAsUtc - utcGuess;
    return utcGuess - offsetMs;
  } catch {
    return utcGuess;
  }
}

function formatRemaining(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(days)}d : ${pad(hours)}h : ${pad(mins)}m : ${pad(secs)}s`;
}

function SideHeroImage({
  cfg,
  side,
}: {
  cfg: HeroImageConfig;
  side: 'left' | 'right';
}) {
  if (!cfg.visible || !cfg.url) return null;
  return (
    <div
      className={`wk-ehero__side-img-wrap wk-ehero__side-img-wrap--${side}`}
      style={{
        width: `${cfg.width || 158}px`,
        height: `${cfg.height || 158}px`,
        borderRadius: `${cfg.borderRadius ?? 16}px`,
        transform: `translate(${cfg.posX || 0}px, calc(-50% + ${cfg.posY || 0}px)) rotate(${cfg.rotate || 0}deg)`,
      }}
    >
      <img
        src={cfg.url}
        alt={cfg.alt || `Event ${side} image`}
        style={{
          objectFit: cfg.fit || 'cover',
          transform:
            cfg.cropZoom && cfg.cropZoom !== 1
              ? `scale(${cfg.cropZoom}) translate(${cfg.cropX || 0}%, ${cfg.cropY || 0}%)`
              : undefined,
        }}
      />
    </div>
  );
}

export function EventHero({ event }: { event: CmsEvent }) {
  const hc = event.heroConfig;
  const cd = hc.countdown;
  const targetMs = getZonedTimestampMs(event.startDate, event.startTime, event.timezone);

  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    if (cd.mode !== 'AUTO' || !targetMs) return;
    setNowMs(Date.now());
    const timer = setInterval(() => {
      const cur = Date.now();
      setNowMs(cur);
      if (cur >= targetMs) {
        clearInterval(timer);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [cd.mode, targetMs]);

  const remainingMs = targetMs ? targetMs - nowMs : 0;
  const isEnded = !targetMs || remainingMs <= 0;

  let countdownDisplay: string | null = null;
  if (hc.showCountdown) {
    if (cd.mode === 'CUSTOM') {
      countdownDisplay = cd.customText || 'Registration Open';
    } else if (!isEnded) {
      countdownDisplay = formatRemaining(remainingMs);
    } else {
      if (cd.afterMode === 'HIDE') countdownDisplay = null;
      else if (cd.afterMode === 'EVENT_STARTED') countdownDisplay = 'Event Started';
      else if (cd.afterMode === 'CUSTOM') countdownDisplay = cd.afterCustomText || 'Event Live';
      else countdownDisplay = 'Event Live';
    }
  }

  const showCard = hc.showDate || hc.showLocation || countdownDisplay !== null;

  return (
    <section className="wk-ehero" aria-label="Event Hero">
      {/* Shared Website Architectural Hero Background */}
      <HeroBackground />

      <div className="wk-ehero__inner">
        {hc.heroLabel && <div className="wk-ehero__badge">{hc.heroLabel}</div>}

        {event.status === 'CANCELLED' && (
          <div style={{ marginBottom: '14px', padding: '8px 16px', borderRadius: '9999px', background: '#FEF2F2', border: '1px solid #FECACA', color: '#B91C1C', fontSize: '13px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <AlertTriangle size={14} /> This event has been cancelled
          </div>
        )}

        <div className="wk-ehero__stage">
          <SideHeroImage cfg={hc.leftImage} side="left" />

          <div className="wk-ehero__title-wrap">
            <h1 className="wk-ehero__title">
              {hc.headingPrefix ? `${hc.headingPrefix} ` : ''}
              <span className="wk-ehero__title-accent">{hc.highlightedText || event.name}</span>
              <span className="wk-ehero__cursor" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
                  <circle cx="10" cy="10" r="8" fill="#0F172A" />
                  <path d="M13 13L25 18L19 20L17 26L13 13Z" fill="#0F172A" stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
              </span>
            </h1>
          </div>

          <SideHeroImage cfg={hc.rightImage} side="right" />
        </div>

        {event.subtitle && <p className="wk-ehero__subtitle">{event.subtitle}</p>}

        {/* Mobile responsive image strip (prevents text overlap) */}
        {(hc.leftImage.visible && hc.leftImage.url) || (hc.rightImage.visible && hc.rightImage.url) ? (
          <div className="wk-ehero__mobile-imgs">
            <SideHeroImage cfg={hc.leftImage} side="left" />
            <SideHeroImage cfg={hc.rightImage} side="right" />
          </div>
        ) : null}

        {showCard && (
          <div className="wk-ehero__card">
            {(hc.showDate || hc.showLocation) && (
              <div className="wk-ehero__meta-row">
                {hc.showDate && (
                  <div className="wk-ehero__meta-item">
                    <span className="wk-ehero__meta-icon" aria-hidden="true">
                      <Calendar size={16} />
                    </span>
                    <span>{formatEventDates(event.startDate, event.endDate)}</span>
                  </div>
                )}
                {hc.showDate && hc.showLocation && <span className="wk-ehero__meta-divider" aria-hidden="true" />}
                {hc.showLocation && (
                  <div className="wk-ehero__meta-item">
                    <span className="wk-ehero__meta-icon" aria-hidden="true">
                      <MapPin size={16} />
                    </span>
                    <span>{event.location || [event.city, event.country].filter(Boolean).join(', ') || 'Location TBA'}</span>
                  </div>
                )}
              </div>
            )}

            {countdownDisplay !== null && (
              <div
                className="wk-ehero__countdown-bar"
                aria-live="polite"
                style={{
                  backgroundColor: cd.backgroundColor || '#1887C9',
                  color: cd.textColor || '#FFFFFF',
                  fontSize: `${cd.fontSize || 28}px`,
                  fontWeight: cd.fontWeight || '700',
                  textAlign: cd.textAlign || 'center',
                }}
              >
                {countdownDisplay}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
