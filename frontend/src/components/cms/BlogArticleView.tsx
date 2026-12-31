'use client';

import React from 'react';
import Link from 'next/link';
import type { CmsBlog } from '@/lib/cms/types';

export function BlogArticleView({ blog, isPreview = false }: { blog: CmsBlog; isPreview?: boolean }) {
  return (
    <article style={{ maxWidth: '840px', margin: '0 auto', padding: '40px 24px 72px', fontFamily: 'var(--font-inter, Inter, sans-serif)', color: '#0F172A' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px', flexWrap: 'wrap' }}>
        <span style={{ background: '#EFF8FF', color: '#1582C6', fontSize: '12px', fontWeight: 700, padding: '4px 12px', borderRadius: '9999px' }}>
          {blog.category || 'Engineering'}
        </span>
        <span style={{ fontSize: '13px', color: '#64748B' }}>
          By {blog.author || 'Webkorps Editorial'} • {blog.publishedAt ? new Date(blog.publishedAt).toLocaleDateString() : 'Draft'}
        </span>
      </div>

      <h1 style={{ fontFamily: 'var(--font-outfit, Outfit, sans-serif)', fontSize: 'clamp(1.9rem, 3.5vw, 2.75rem)', fontWeight: 800, lineHeight: 1.15, margin: '0 0 16px', color: '#0F172A' }}>
        {blog.title || 'Untitled Article'}
      </h1>

      {blog.excerpt && (
        <p style={{ fontSize: '1.15rem', lineHeight: 1.6, color: '#475569', margin: '0 0 28px' }}>
          {blog.excerpt}
        </p>
      )}

      {blog.featuredImage && (
        <div style={{ borderRadius: '18px', overflow: 'hidden', marginBottom: '32px', border: '1px solid #E2E8F0' }}>
          <img src={blog.featuredImage} alt={blog.title} style={{ width: '100%', maxHeight: '440px', objectFit: 'cover', display: 'block' }} />
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {(blog.blocks || []).map((b) => {
          if (b.type === 'heading') {
            const Tag = b.level === 'h3' ? 'h3' : 'h2';
            return (
              <Tag key={b.id} style={{ fontFamily: 'var(--font-outfit, Outfit, sans-serif)', fontSize: b.level === 'h3' ? '1.35rem' : '1.7rem', fontWeight: 700, margin: '12px 0 0', color: '#0F172A' }}>
                {b.text}
              </Tag>
            );
          }
          if (b.type === 'paragraph') {
            return (
              <p key={b.id} style={{ fontSize: '1.05rem', lineHeight: 1.75, color: '#334155', margin: 0, whiteSpace: 'pre-wrap' }}>
                {b.text}
              </p>
            );
          }
          if (b.type === 'image' && b.url) {
            return (
              <figure key={b.id} style={{ margin: '8px 0' }}>
                <img src={b.url} alt={b.alt || ''} style={{ width: '100%', borderRadius: '14px', objectFit: 'cover' }} />
                {b.caption && <figcaption style={{ fontSize: '13px', color: '#64748B', textAlign: 'center', marginTop: '8px' }}>{b.caption}</figcaption>}
              </figure>
            );
          }
          if (b.type === 'quote') {
            return (
              <blockquote key={b.id} style={{ margin: '8px 0', padding: '18px 24px', borderLeft: '4px solid #1582C6', background: '#F8FAFC', borderRadius: '0 12px 12px 0' }}>
                <p style={{ margin: 0, fontSize: '1.1rem', fontStyle: 'italic', color: '#0F172A' }}>“{b.text}”</p>
                {b.author && <footer style={{ marginTop: '8px', fontSize: '13px', fontWeight: 600, color: '#64748B' }}>— {b.author}</footer>}
              </blockquote>
            );
          }
          if (b.type === 'list') {
            return (
              <ul key={b.id} style={{ margin: 0, paddingLeft: '22px', display: 'flex', flexDirection: 'column', gap: '8px', color: '#334155', fontSize: '1.02rem', lineHeight: 1.65 }}>
                {(b.items || []).map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            );
          }
          if (b.type === 'callout') {
            return (
              <div key={b.id} style={{ padding: '20px 24px', borderRadius: '14px', background: '#EFF8FF', border: '1px solid #BAE6FD', color: '#0C4A6E' }}>
                <strong style={{ display: 'block', marginBottom: '6px', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Key Takeaway</strong>
                <p style={{ margin: 0, lineHeight: 1.6 }}>{b.text}</p>
              </div>
            );
          }
          if (b.type === 'cta') {
            return (
              <div key={b.id} style={{ padding: '32px', borderRadius: '18px', background: 'linear-gradient(135deg, #0F172A 0%, #1582C6 100%)', color: '#FFFFFF', textAlign: 'center', marginTop: '12px' }}>
                <h3 style={{ margin: '0 0 10px', fontSize: '1.45rem', fontWeight: 700 }}>{b.text || 'Ready to build with Webkorps?'}</h3>
                <Link
                  href={isPreview ? '#' : b.buttonUrl || '/contact-us'}
                  onClick={(e) => isPreview && e.preventDefault()}
                  style={{ display: 'inline-block', marginTop: '8px', padding: '12px 26px', borderRadius: '9999px', background: '#FFFFFF', color: '#0F172A', fontWeight: 700, textDecoration: 'none' }}
                >
                  {b.buttonLabel || 'Start a Conversation'}
                </Link>
              </div>
            );
          }
          return null;
        })}
      </div>
    </article>
  );
}
