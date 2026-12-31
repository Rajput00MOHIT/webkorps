'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowLeft, ArrowUp, ExternalLink, Monitor, Plus, Save, Smartphone, Trash2, Upload } from 'lucide-react';
import type { BlogBlock, CmsBlog } from '@/lib/cms/types';
import { BlogArticleView } from '@/components/cms/BlogArticleView';

export function BlogSplitEditor({ initial }: { initial: CmsBlog }) {
  const [blog, setBlog] = useState<CmsBlog>(initial);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  function notify(msg: string) {
    setNotice(msg);
    setTimeout(() => setNotice((c) => (c === msg ? null : c)), 3000);
  }

  async function save(nextStatus?: 'DRAFT' | 'PUBLISHED') {
    setSaving(true);
    try {
      const payload = nextStatus ? { ...blog, status: nextStatus } : blog;
      const res = await fetch(`/api/cms/blogs/${blog.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (res.ok && json.item) {
        setBlog(json.item);
        notify(nextStatus === 'PUBLISHED' ? 'Published live!' : 'Saved!');
      } else {
        notify(json?.error || 'Save failed');
      }
    } finally {
      setSaving(false);
    }
  }

  async function uploadImage(file: File, onUrl: (url: string) => void) {
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/cms/media', { method: 'POST', body: fd });
    const json = await res.json();
    if (res.ok && json.url) {
      onUrl(json.url);
      notify('Image uploaded');
    } else {
      notify(json?.error || 'Upload failed');
    }
  }

  function addBlock(type: BlogBlock['type']) {
    const newBlock: BlogBlock = {
      id: `blk_${Math.random().toString(36).slice(2, 8)}`,
      type,
      level: type === 'heading' ? 'h2' : undefined,
      text: type === 'heading' ? 'Section Heading' : type === 'quote' ? 'Memorable insight...' : type === 'cta' ? 'Ready to build with Webkorps?' : type === 'callout' ? 'Key takeaway summary...' : type === 'paragraph' ? 'Write your paragraph here...' : undefined,
      items: type === 'list' ? ['First key point', 'Second key point'] : undefined,
      buttonLabel: type === 'cta' ? 'Start a Conversation' : undefined,
      buttonUrl: type === 'cta' ? '/contact-us' : undefined,
    };
    setBlog((b) => ({ ...b, blocks: [...b.blocks, newBlock] }));
  }

  function updateBlock(id: string, patch: Partial<BlogBlock>) {
    setBlog((b) => ({ ...b, blocks: b.blocks.map((blk) => (blk.id === id ? { ...blk, ...patch } : blk)) }));
  }

  function moveBlock(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    if (target < 0 || target >= blog.blocks.length) return;
    const next = [...blog.blocks];
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    setBlog((b) => ({ ...b, blocks: next }));
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: '#F1F5F9', fontFamily: 'var(--font-inter, Inter, sans-serif)' }}>
      {/* Top Bar */}
      <header style={{ height: '56px', background: '#0F172A', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link href="/admin/blogs" style={{ color: '#E2E8F0', textDecoration: 'none', fontSize: '13px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <ArrowLeft size={15} /> Blogs
          </Link>
          <span style={{ fontWeight: 700, fontSize: '14px' }}>{blog.title || 'Untitled'}</span>
          <span style={{ fontSize: '11px', fontWeight: 700, padding: '3px 9px', borderRadius: '9999px', background: blog.status === 'PUBLISHED' ? '#059669' : '#334155' }}>
            {blog.status}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button type="button" onClick={() => setPreviewMode('desktop')} style={{ padding: '6px 10px', borderRadius: '7px', border: '1px solid #334155', background: previewMode === 'desktop' ? '#1582C6' : '#1E293B', color: '#FFFFFF', cursor: 'pointer' }}>
            <Monitor size={14} />
          </button>
          <button type="button" onClick={() => setPreviewMode('mobile')} style={{ padding: '6px 10px', borderRadius: '7px', border: '1px solid #334155', background: previewMode === 'mobile' ? '#1582C6' : '#1E293B', color: '#FFFFFF', cursor: 'pointer' }}>
            <Smartphone size={14} />
          </button>
          {blog.status === 'PUBLISHED' && (
            <Link href={`/insights/${blog.slug}`} target="_blank" style={{ padding: '7px 12px', borderRadius: '7px', border: '1px solid #334155', color: '#7DD3FC', fontSize: '12px', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <ExternalLink size={13} /> View Live
            </Link>
          )}
          <button type="button" onClick={() => save()} disabled={saving} style={{ padding: '7px 14px', borderRadius: '7px', border: 'none', background: '#1582C6', color: '#FFFFFF', fontSize: '12px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Save size={14} /> {saving ? 'Saving...' : 'Save Draft'}
          </button>
          <button type="button" onClick={() => save(blog.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED')} disabled={saving} style={{ padding: '7px 14px', borderRadius: '7px', border: 'none', background: blog.status === 'PUBLISHED' ? '#475569' : '#059669', color: '#FFFFFF', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}>
            {blog.status === 'PUBLISHED' ? 'Unpublish' : 'Publish'}
          </button>
        </div>
      </header>

      {/* Split Workspace */}
      <div style={{ display: 'grid', gridTemplateColumns: '480px 1fr', flex: 1, minHeight: 0 }}>
        {/* Left: Structured Editor */}
        <aside style={{ background: '#FFFFFF', borderRight: '1px solid #E2E8F0', overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'grid', gap: '10px' }}>
            <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Article Title</label>
            <input value={blog.title} onChange={(e) => setBlog({ ...blog, title: e.target.value })} style={{ padding: '9px 11px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px', fontWeight: 600 }} />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Slug</label>
                <input value={blog.slug} onChange={(e) => setBlog({ ...blog, slug: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }} />
              </div>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Category</label>
                <input value={blog.category} onChange={(e) => setBlog({ ...blog, category: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }} />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Author</label>
              <input value={blog.author} onChange={(e) => setBlog({ ...blog, author: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }} />
            </div>

            <div>
              <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Short Summary / Excerpt</label>
              <textarea rows={2} value={blog.excerpt} onChange={(e) => setBlog({ ...blog, excerpt: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }} />
            </div>

            <div>
              <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Featured Image</label>
              <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                <input value={blog.featuredImage} onChange={(e) => setBlog({ ...blog, featuredImage: e.target.value })} style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px' }} />
                <label style={{ padding: '8px 12px', borderRadius: '8px', background: '#EFF8FF', color: '#1582C6', fontWeight: 700, fontSize: '12px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <Upload size={13} /> Upload
                  <input type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0], (url) => setBlog({ ...blog, featuredImage: url }))} />
                </label>
              </div>
            </div>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0', margin: '4px 0' }} />

          {/* Blocks */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <strong style={{ fontSize: '13px' }}>Article Content Blocks ({blog.blocks.length})</strong>
            </div>

            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
              {(['heading', 'paragraph', 'image', 'quote', 'list', 'callout', 'cta'] as const).map((t) => (
                <button key={t} type="button" onClick={() => addBlock(t)} style={{ padding: '5px 10px', borderRadius: '7px', border: '1px solid #CBD5E1', background: '#F8FAFC', fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <Plus size={12} /> {t}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {blog.blocks.map((blk, idx) => (
                <div key={blk.id} style={{ border: '1px solid #E2E8F0', borderRadius: '10px', padding: '12px', background: '#F8FAFC' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 800, color: '#1582C6', textTransform: 'uppercase' }}>{blk.type}</span>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <button type="button" onClick={() => moveBlock(idx, -1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}><ArrowUp size={13} /></button>
                      <button type="button" onClick={() => moveBlock(idx, 1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}><ArrowDown size={13} /></button>
                      <button type="button" onClick={() => setBlog((b) => ({ ...b, blocks: b.blocks.filter((x) => x.id !== blk.id) }))} style={{ border: 'none', background: 'transparent', color: '#DC2626', cursor: 'pointer' }}><Trash2 size={13} /></button>
                    </div>
                  </div>

                  {blk.type === 'heading' && (
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <select value={blk.level || 'h2'} onChange={(e) => updateBlock(blk.id, { level: e.target.value as any })} style={{ padding: '7px', borderRadius: '7px', border: '1px solid #CBD5E1' }}>
                        <option value="h2">H2</option>
                        <option value="h3">H3</option>
                      </select>
                      <input value={blk.text || ''} onChange={(e) => updateBlock(blk.id, { text: e.target.value })} style={{ flex: 1, padding: '7px 9px', borderRadius: '7px', border: '1px solid #CBD5E1', fontSize: '13px' }} />
                    </div>
                  )}

                  {(blk.type === 'paragraph' || blk.type === 'callout') && (
                    <textarea rows={3} value={blk.text || ''} onChange={(e) => updateBlock(blk.id, { text: e.target.value })} style={{ width: '100%', padding: '7px 9px', borderRadius: '7px', border: '1px solid #CBD5E1', fontSize: '13px' }} />
                  )}

                  {blk.type === 'quote' && (
                    <div style={{ display: 'grid', gap: '6px' }}>
                      <textarea rows={2} placeholder="Quote text" value={blk.text || ''} onChange={(e) => updateBlock(blk.id, { text: e.target.value })} style={{ width: '100%', padding: '7px 9px', borderRadius: '7px', border: '1px solid #CBD5E1', fontSize: '13px' }} />
                      <input placeholder="Attribution" value={blk.author || ''} onChange={(e) => updateBlock(blk.id, { author: e.target.value })} style={{ padding: '7px 9px', borderRadius: '7px', border: '1px solid #CBD5E1', fontSize: '13px' }} />
                    </div>
                  )}

                  {blk.type === 'list' && (
                    <textarea rows={4} placeholder="One bullet item per line" value={(blk.items || []).join('\n')} onChange={(e) => updateBlock(blk.id, { items: e.target.value.split('\n') })} style={{ width: '100%', padding: '7px 9px', borderRadius: '7px', border: '1px solid #CBD5E1', fontSize: '13px' }} />
                  )}

                  {blk.type === 'image' && (
                    <div style={{ display: 'grid', gap: '6px' }}>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <input placeholder="Image URL" value={blk.url || ''} onChange={(e) => updateBlock(blk.id, { url: e.target.value })} style={{ flex: 1, padding: '7px 9px', borderRadius: '7px', border: '1px solid #CBD5E1', fontSize: '13px' }} />
                        <label style={{ padding: '7px 10px', borderRadius: '7px', background: '#EFF8FF', color: '#1582C6', fontWeight: 700, fontSize: '12px', cursor: 'pointer' }}>
                          Upload
                          <input type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0], (url) => updateBlock(blk.id, { url }))} />
                        </label>
                      </div>
                      <input placeholder="Caption (optional)" value={blk.caption || ''} onChange={(e) => updateBlock(blk.id, { caption: e.target.value })} style={{ padding: '7px 9px', borderRadius: '7px', border: '1px solid #CBD5E1', fontSize: '13px' }} />
                    </div>
                  )}

                  {blk.type === 'cta' && (
                    <div style={{ display: 'grid', gap: '6px' }}>
                      <input placeholder="CTA Heading" value={blk.text || ''} onChange={(e) => updateBlock(blk.id, { text: e.target.value })} style={{ padding: '7px 9px', borderRadius: '7px', border: '1px solid #CBD5E1', fontSize: '13px' }} />
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                        <input placeholder="Button Label" value={blk.buttonLabel || ''} onChange={(e) => updateBlock(blk.id, { buttonLabel: e.target.value })} style={{ padding: '7px 9px', borderRadius: '7px', border: '1px solid #CBD5E1', fontSize: '13px' }} />
                        <input placeholder="Button URL" value={blk.buttonUrl || ''} onChange={(e) => updateBlock(blk.id, { buttonUrl: e.target.value })} style={{ padding: '7px 9px', borderRadius: '7px', border: '1px solid #CBD5E1', fontSize: '13px' }} />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0', margin: '4px 0' }} />

          <div style={{ display: 'grid', gap: '8px' }}>
            <strong style={{ fontSize: '12px', color: '#475569', textTransform: 'uppercase' }}>SEO Settings</strong>
            <input placeholder="SEO Title" value={blog.seoTitle} onChange={(e) => setBlog({ ...blog, seoTitle: e.target.value })} style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px' }} />
            <textarea rows={2} placeholder="Meta Description" value={blog.seoDescription} onChange={(e) => setBlog({ ...blog, seoDescription: e.target.value })} style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px' }} />
          </div>
        </aside>

        {/* Right: Live Preview */}
        <section style={{ overflowY: 'auto', padding: '24px', display: 'flex', justifyContent: 'center', alignItems: 'flex-start' }}>
          <div style={{ width: previewMode === 'desktop' ? '100%' : '390px', maxWidth: '960px', background: '#FFFFFF', borderRadius: '14px', boxShadow: '0 16px 40px rgba(15, 23, 42, 0.1)', transition: 'width 0.2s ease' }}>
            <BlogArticleView blog={blog} isPreview />
          </div>
        </section>
      </div>

      {notice && (
        <div style={{ position: 'fixed', bottom: '20px', left: '50%', transform: 'translateX(-50%)', background: '#0F172A', color: '#FFFFFF', padding: '9px 18px', borderRadius: '9999px', fontSize: '13px', fontWeight: 600, zIndex: 50 }}>
          {notice}
        </div>
      )}
    </div>
  );
}
