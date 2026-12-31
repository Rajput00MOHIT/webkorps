'use client';

import React from 'react';
import Link from 'next/link';
import type { CmsCaseStudy } from '@/lib/cms/types';

export function CaseStudyView({ study, isPreview = false }: { study: CmsCaseStudy; isPreview?: boolean }) {
  return (
    <div style={{ fontFamily: 'var(--font-inter, Inter, sans-serif)', color: '#0F172A' }}>
      {/* Hero */}
      <section style={{ background: '#F0F9FF', padding: '56px 24px' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto', display: 'grid', gridTemplateColumns: study.thumbnail ? '1.1fr 0.9fr' : '1fr', gap: '36px', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
              <span style={{ background: '#FFFFFF', color: '#1582C6', padding: '4px 12px', borderRadius: '9999px', fontSize: '12px', fontWeight: 700, border: '1px solid #BAE6FD' }}>
                {study.industry}
              </span>
              <span style={{ background: '#FFFFFF', color: '#475569', padding: '4px 12px', borderRadius: '9999px', fontSize: '12px', fontWeight: 600, border: '1px solid #E2E8F0' }}>
                {study.appType}
              </span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-outfit, Outfit, sans-serif)', fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)', fontWeight: 800, lineHeight: 1.15, margin: '0 0 14px' }}>
              {study.title}
            </h1>
            {study.client && (
              <p style={{ margin: '0 0 12px', fontWeight: 700, color: '#1582C6', fontSize: '15px' }}>
                Client: {study.client}
              </p>
            )}
            <p style={{ margin: '0 0 24px', fontSize: '1.08rem', lineHeight: 1.65, color: '#475569' }}>
              {study.summary}
            </p>
            <Link
              href={isPreview ? '#' : '/contact-us'}
              onClick={(e) => isPreview && e.preventDefault()}
              style={{ display: 'inline-block', padding: '12px 26px', borderRadius: '9999px', background: '#1582C6', color: '#FFFFFF', fontWeight: 700, textDecoration: 'none' }}
            >
              Discuss a Similar Project →
            </Link>
          </div>
          {study.thumbnail && (
            <div style={{ borderRadius: '18px', overflow: 'hidden', border: '1px solid #BAE6FD', background: '#FFFFFF' }}>
              <img src={study.thumbnail} alt={study.title} style={{ width: '100%', maxHeight: '360px', objectFit: 'cover', display: 'block' }} />
            </div>
          )}
        </div>
      </section>

      {/* Metrics */}
      {study.metrics?.length > 0 && (
        <section style={{ maxWidth: '1120px', margin: '0 auto', padding: '40px 24px 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            {study.metrics.map((m, i) => (
              <div key={i} style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '22px' }}>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: '#1582C6', lineHeight: 1.1 }}>{m.value}</div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: '#334155', marginTop: '6px' }}>{m.label}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Challenge / Solution / Results */}
      <section style={{ maxWidth: '1120px', margin: '0 auto', padding: '44px 24px 64px', display: 'flex', flexDirection: 'column', gap: '28px' }}>
        {study.challenge && (
          <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '28px' }}>
            <h2 style={{ margin: '0 0 10px', fontSize: '1.4rem', fontWeight: 700 }}>The Challenge</h2>
            <p style={{ margin: 0, fontSize: '1.02rem', lineHeight: 1.7, color: '#475569', whiteSpace: 'pre-wrap' }}>{study.challenge}</p>
          </div>
        )}
        {study.solution && (
          <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '28px' }}>
            <h2 style={{ margin: '0 0 10px', fontSize: '1.4rem', fontWeight: 700 }}>Our Engineering Solution</h2>
            <p style={{ margin: 0, fontSize: '1.02rem', lineHeight: 1.7, color: '#475569', whiteSpace: 'pre-wrap' }}>{study.solution}</p>
          </div>
        )}
        {study.results && (
          <div style={{ background: '#EFF8FF', border: '1px solid #BAE6FD', borderRadius: '16px', padding: '28px' }}>
            <h2 style={{ margin: '0 0 10px', fontSize: '1.4rem', fontWeight: 700, color: '#0C4A6E' }}>Business Impact & Results</h2>
            <p style={{ margin: 0, fontSize: '1.02rem', lineHeight: 1.7, color: '#0F172A', whiteSpace: 'pre-wrap' }}>{study.results}</p>
          </div>
        )}

        {study.techStack?.length > 0 && (
          <div>
            <h3 style={{ margin: '0 0 12px', fontSize: '1.1rem', fontWeight: 700 }}>Technology Stack</h3>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {study.techStack.map((tech, i) => (
                <span key={i} style={{ background: '#F1F5F9', color: '#0F172A', padding: '6px 14px', borderRadius: '9999px', fontSize: '13px', fontWeight: 600 }}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {study.testimonialQuote && (
          <blockquote style={{ margin: 0, background: '#0F172A', color: '#FFFFFF', borderRadius: '18px', padding: '32px' }}>
            <p style={{ margin: '0 0 12px', fontSize: '1.15rem', lineHeight: 1.6 }}>“{study.testimonialQuote}”</p>
            <footer style={{ fontSize: '14px', color: '#94A3B8' }}>
              <strong style={{ color: '#FFFFFF' }}>{study.testimonialAuthor}</strong>
              {study.testimonialRole ? ` — ${study.testimonialRole}` : ''}
            </footer>
          </blockquote>
        )}
      </section>
    </div>
  );
}
