'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Monitor, Save, Smartphone } from 'lucide-react';
import type { CmsJob, JobStatus } from '@/lib/cms/types';
import { JobDetailView } from '@/components/cms/JobDetailView';

export function JobSplitEditor({ initial }: { initial: CmsJob }) {
  const [job, setJob] = useState<CmsJob>(initial);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  function notify(msg: string) {
    setNotice(msg);
    setTimeout(() => setNotice((c) => (c === msg ? null : c)), 3000);
  }

  async function save(nextStatus?: JobStatus) {
    setSaving(true);
    try {
      const payload = nextStatus ? { ...job, status: nextStatus } : job;
      const res = await fetch(`/api/cms/jobs/${job.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (res.ok && json.item) {
        setJob(json.item);
        notify(nextStatus === 'OPEN' ? 'Job published & open!' : 'Saved!');
      } else {
        notify(json?.error || 'Save failed');
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: '#F1F5F9', fontFamily: 'var(--font-inter, Inter, sans-serif)' }}>
      <header style={{ height: '56px', background: '#0F172A', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link href="/admin/careers" style={{ color: '#E2E8F0', textDecoration: 'none', fontSize: '13px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <ArrowLeft size={15} /> Jobs
          </Link>
          <span style={{ fontWeight: 700, fontSize: '14px' }}>{job.title}</span>
          <span style={{ fontSize: '11px', fontWeight: 700, padding: '3px 9px', borderRadius: '9999px', background: job.status === 'OPEN' ? '#059669' : '#334155' }}>
            {job.status}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button type="button" onClick={() => setPreviewMode('desktop')} style={{ padding: '6px 10px', borderRadius: '7px', border: '1px solid #334155', background: previewMode === 'desktop' ? '#1582C6' : '#1E293B', color: '#FFFFFF', cursor: 'pointer' }}>
            <Monitor size={14} />
          </button>
          <button type="button" onClick={() => setPreviewMode('mobile')} style={{ padding: '6px 10px', borderRadius: '7px', border: '1px solid #334155', background: previewMode === 'mobile' ? '#1582C6' : '#1E293B', color: '#FFFFFF', cursor: 'pointer' }}>
            <Smartphone size={14} />
          </button>
          {job.status === 'OPEN' && (
            <Link href={`/careers/${job.slug}`} target="_blank" style={{ padding: '7px 12px', borderRadius: '7px', border: '1px solid #334155', color: '#7DD3FC', fontSize: '12px', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <ExternalLink size={13} /> View Live
            </Link>
          )}
          <button type="button" onClick={() => save()} disabled={saving} style={{ padding: '7px 14px', borderRadius: '7px', border: 'none', background: '#1582C6', color: '#FFFFFF', fontSize: '12px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Save size={14} /> {saving ? 'Saving...' : 'Save Draft'}
          </button>
          <button type="button" onClick={() => save(job.status === 'OPEN' ? 'CLOSED' : 'OPEN')} disabled={saving} style={{ padding: '7px 14px', borderRadius: '7px', border: 'none', background: job.status === 'OPEN' ? '#475569' : '#059669', color: '#FFFFFF', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}>
            {job.status === 'OPEN' ? 'Close Job' : 'Publish & Open'}
          </button>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '460px 1fr', flex: 1, minHeight: 0 }}>
        <aside style={{ background: '#FFFFFF', borderRight: '1px solid #E2E8F0', overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Job Title</label>
            <input value={job.title} onChange={(e) => setJob({ ...job, title: e.target.value })} style={{ width: '100%', padding: '9px 11px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px', fontWeight: 600, marginTop: '4px' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Slug</label>
              <input value={job.slug} onChange={(e) => setJob({ ...job, slug: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }} />
            </div>
            <div>
              <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Department</label>
              <input value={job.department} onChange={(e) => setJob({ ...job, department: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Employment Type</label>
              <select value={job.employmentType} onChange={(e) => setJob({ ...job, employmentType: e.target.value as any })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }}>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Work Mode</label>
              <select value={job.workMode} onChange={(e) => setJob({ ...job, workMode: e.target.value as any })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }}>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
                <option value="Remote">Remote</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Location</label>
              <input value={job.location} onChange={(e) => setJob({ ...job, location: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }} />
            </div>
            <div>
              <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Experience</label>
              <input value={job.experience} onChange={(e) => setJob({ ...job, experience: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }} />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Role Summary</label>
            <textarea rows={3} value={job.summary} onChange={(e) => setJob({ ...job, summary: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }} />
          </div>

          <div>
            <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Responsibilities (one per line)</label>
            <textarea rows={4} value={(job.responsibilities || []).join('\n')} onChange={(e) => setJob({ ...job, responsibilities: e.target.value.split('\n') })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }} />
          </div>

          <div>
            <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Requirements (one per line)</label>
            <textarea rows={4} value={(job.requirements || []).join('\n')} onChange={(e) => setJob({ ...job, requirements: e.target.value.split('\n') })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }} />
          </div>

          <div>
            <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Benefits & Perks (one per line)</label>
            <textarea rows={3} value={(job.benefits || []).join('\n')} onChange={(e) => setJob({ ...job, benefits: e.target.value.split('\n') })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', marginTop: '4px' }} />
          </div>
        </aside>

        <section style={{ overflowY: 'auto', padding: '24px', display: 'flex', justifyContent: 'center', alignItems: 'flex-start' }}>
          <div style={{ width: previewMode === 'desktop' ? '100%' : '390px', maxWidth: '960px', background: '#FFFFFF', borderRadius: '14px', boxShadow: '0 16px 40px rgba(15, 23, 42, 0.1)', overflow: 'hidden', transition: 'width 0.2s ease' }}>
            <JobDetailView job={job} isPreview />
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
