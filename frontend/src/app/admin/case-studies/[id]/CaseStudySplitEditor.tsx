'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Monitor, Plus, Save, Smartphone, Trash2, Upload } from 'lucide-react';
import type { CmsCaseStudy } from '@/lib/cms/types';
import { CaseStudyView } from '@/components/cms/CaseStudyView';

export function CaseStudySplitEditor({ initial }: { initial: CmsCaseStudy }) {
  const [study, setStudy] = useState<CmsCaseStudy>(initial);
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
      const payload = nextStatus ? { ...study, status: nextStatus } : study;
      const res = await fetch(`/api/cms/case-studies/${study.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (res.ok && json.item) {
        setStudy(json.item);
        notify(nextStatus === 'PUBLISHED' ? 'Published live!' : 'Saved!');
      } else {
        notify(json?.error || 'Save failed');
      }
    } finally {
      setSaving(false);
    }
  }

  async function uploadThumb(file: File) {
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/cms/media', { method: 'POST', body: fd });
    const json = await res.json();
    if (res.ok && json.url) {
      setStudy((s) => ({ ...s, thumbnail: json.url }));
      notify('Thumbnail uploaded');
    } else {
      notify(json?.error || 'Upload failed');
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: '#F1F5F9', fontFamily: 'var(--font-inter, Inter, sans-serif)' }}>
      <header style={{ height: '56px', background: '#0F172A', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link href="/admin/case-studies" style={{ color: '#E2E8F0', textDecoration: 'none', fontSize: '13px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <ArrowLeft size={15} /> Case Studies
          </Link>
          <span style={{ fontWeight: 700, fontSize: '14px' }}>{study.title}</span>
          <span style={{ fontSize: '11px', fontWeight: 700, padding: '3px 9px', borderRadius: '9999px', background: study.status === 'PUBLISHED' ? '#059669' : '#334155' }}>
            {study.status}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button type="button" onClick={() => setPreviewMode('desktop')} style={{ padding: '6px 10px', borderRadius: '7px', border: '1px solid #334155', background: previewMode === 'desktop' ? '#1582C6' : '#1E293B', color: '#FFFFFF', cursor: 'pointer' }}>
            <Monitor size={14} />
          </button>
          <button type="button" onClick={() => setPreviewMode('mobile')} style={{ padding: '6px 10px', borderRadius: '7px', border: '1px solid #334155', background: previewMode === 'mobile' ? '#1582C6' : '#1E293B', color: '#FFFFFF', cursor: 'pointer' }}>
            <Smartphone size={14} />
          </button>
          {study.status === 'PUBLISHED' && (
            <Link href={`/case-studies/${study.slug}`} target="_blank" style={{ padding: '7px 12px', borderRadius: '7px', border: '1px solid #334155', color: '#7DD3FC', fontSize: '12px', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <ExternalLink size={13} /> View Live
            </Link>
          )}
          <button type="button" onClick={() => save()} disabled={saving} style={{ padding: '7px 14px', borderRadius: '7px', border: 'none', background: '#1582C6', color: '#FFFFFF', fontSize: '12px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Save size={14} /> {saving ? 'Saving...' : 'Save Draft'}
          </button>
          <button type="button" onClick={() => save(study.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED')} disabled={saving} style={{ padding: '7px 14px', borderRadius: '7px', border: 'none', background: study.status === 'PUBLISHED' ? '#475569' : '#059669', color: '#FFFFFF', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}>
            {study.status === 'PUBLISHED' ? 'Unpublish' : 'Publish'}
          </button>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '480px 1fr', flex: 1, minHeight: 0 }}>
        <aside style={{ background: '#FFFFFF', borderRight: '1px solid #E2E8F0', overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Case Study Title</label>
            <input value={study.title} onChange={(e) => setStudy({ ...study, title: e.target.value })} style={{ width: '100%', padding: '9px 11px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px', fontWeight: 600, marginTop: '4px' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Slug</label>
              <input value={study.slug} onChange={(e) => setStudy({ ...study, slug: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }} />
            </div>
            <div>
              <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Client Name</label>
              <input value={study.client} onChange={(e) => setStudy({ ...study, client: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Industry</label>
              <input value={study.industry} onChange={(e) => setStudy({ ...study, industry: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }} />
            </div>
            <div>
              <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Application Type</label>
              <select value={study.appType} onChange={(e) => setStudy({ ...study, appType: e.target.value as any })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }}>
                <option value="Web Application">Web Application</option>
                <option value="Mobile Application">Mobile Application</option>
                <option value="Enterprise Platform">Enterprise Platform</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Thumbnail Image</label>
            <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
              <input value={study.thumbnail} onChange={(e) => setStudy({ ...study, thumbnail: e.target.value })} style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px' }} />
              <label style={{ padding: '8px 12px', borderRadius: '8px', background: '#EFF8FF', color: '#1582C6', fontWeight: 700, fontSize: '12px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <Upload size={13} /> Upload
                <input type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && uploadThumb(e.target.files[0])} />
              </label>
            </div>
          </div>

          <div>
            <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Project Summary</label>
            <textarea rows={2} value={study.summary} onChange={(e) => setStudy({ ...study, summary: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }} />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Key KPI Metrics</label>
              <button type="button" onClick={() => setStudy({ ...study, metrics: [...study.metrics, { value: '50%', label: 'New Metric' }] })} style={{ border: 'none', background: '#EFF8FF', color: '#1582C6', borderRadius: '6px', padding: '4px 8px', fontSize: '11px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                <Plus size={12} /> Add
              </button>
            </div>
            {study.metrics.map((m, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '100px 1fr 28px', gap: '6px', marginBottom: '6px' }}>
                <input placeholder="42%" value={m.value} onChange={(e) => setStudy({ ...study, metrics: study.metrics.map((x, idx) => (idx === i ? { ...x, value: e.target.value } : x)) })} style={{ padding: '7px', borderRadius: '7px', border: '1px solid #CBD5E1', fontSize: '13px' }} />
                <input placeholder="Metric label" value={m.label} onChange={(e) => setStudy({ ...study, metrics: study.metrics.map((x, idx) => (idx === i ? { ...x, label: e.target.value } : x)) })} style={{ padding: '7px', borderRadius: '7px', border: '1px solid #CBD5E1', fontSize: '13px' }} />
                <button type="button" onClick={() => setStudy({ ...study, metrics: study.metrics.filter((_, idx) => idx !== i) })} style={{ border: 'none', background: 'transparent', color: '#DC2626', cursor: 'pointer' }}><Trash2 size={13} /></button>
              </div>
            ))}
          </div>

          <div>
            <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>The Challenge</label>
            <textarea rows={3} value={study.challenge} onChange={(e) => setStudy({ ...study, challenge: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }} />
          </div>

          <div>
            <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>The Solution</label>
            <textarea rows={3} value={study.solution} onChange={(e) => setStudy({ ...study, solution: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }} />
          </div>

          <div>
            <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Results & Impact</label>
            <textarea rows={3} value={study.results} onChange={(e) => setStudy({ ...study, results: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }} />
          </div>

          <div>
            <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Tech Stack (comma separated)</label>
            <input value={(study.techStack || []).join(', ')} onChange={(e) => setStudy({ ...study, techStack: e.target.value.split(',').map((t) => t.trim()).filter(Boolean) })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }} />
          </div>

          <div>
            <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Client Testimonial</label>
            <textarea rows={2} placeholder="Quote" value={study.testimonialQuote} onChange={(e) => setStudy({ ...study, testimonialQuote: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '6px' }}>
              <input placeholder="Author" value={study.testimonialAuthor} onChange={(e) => setStudy({ ...study, testimonialAuthor: e.target.value })} style={{ padding: '7px 9px', borderRadius: '7px', border: '1px solid #CBD5E1', fontSize: '13px' }} />
              <input placeholder="Role / Title" value={study.testimonialRole} onChange={(e) => setStudy({ ...study, testimonialRole: e.target.value })} style={{ padding: '7px 9px', borderRadius: '7px', border: '1px solid #CBD5E1', fontSize: '13px' }} />
            </div>
          </div>
        </aside>

        <section style={{ overflowY: 'auto', padding: '24px', display: 'flex', justifyContent: 'center', alignItems: 'flex-start' }}>
          <div style={{ width: previewMode === 'desktop' ? '100%' : '390px', maxWidth: '1080px', background: '#FFFFFF', borderRadius: '14px', boxShadow: '0 16px 40px rgba(15, 23, 42, 0.1)', overflow: 'hidden', transition: 'width 0.2s ease' }}>
            <CaseStudyView study={study} isPreview />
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
