'use client';

import React, { useState } from 'react';
import type { CmsJob } from '@/lib/cms/types';

export function JobDetailView({ job, isPreview = false }: { job: CmsJob; isPreview?: boolean }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [experience, setExperience] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [resume, setResume] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok?: boolean; msg: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isPreview) return;
    setSubmitting(true);
    setResult(null);
    try {
      const fd = new FormData();
      fd.append('jobId', job.id);
      fd.append('name', name);
      fd.append('email', email);
      fd.append('phone', phone);
      fd.append('experience', experience);
      fd.append('linkedinUrl', linkedinUrl);
      fd.append('coverNote', coverNote);
      if (resume) fd.append('resume', resume);
      const res = await fetch('/api/cms/public/apply', { method: 'POST', body: fd });
      const json = await res.json();
      if (res.ok) {
        setResult({ ok: true, msg: 'Application submitted! Our hiring team will contact you soon.' });
        setName('');
        setEmail('');
        setPhone('');
        setExperience('');
        setLinkedinUrl('');
        setCoverNote('');
        setResume(null);
      } else {
        setResult({ ok: false, msg: json?.error || 'Could not submit application.' });
      }
    } catch {
      setResult({ ok: false, msg: 'Network error while submitting application.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div style={{ fontFamily: 'var(--font-inter, Inter, sans-serif)', color: '#0F172A' }}>
      <section style={{ background: '#F0F9FF', padding: '56px 24px 44px' }}>
        <div style={{ maxWidth: '920px', margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
            {[job.department, job.employmentType, job.workMode, job.location, job.experience].filter(Boolean).map((tag, i) => (
              <span key={i} style={{ background: '#FFFFFF', border: '1px solid #BAE6FD', color: '#0369A1', padding: '4px 12px', borderRadius: '9999px', fontSize: '12px', fontWeight: 700 }}>
                {tag}
              </span>
            ))}
          </div>
          <h1 style={{ fontFamily: 'var(--font-outfit, Outfit, sans-serif)', fontSize: 'clamp(1.9rem, 3.2vw, 2.6rem)', fontWeight: 800, margin: '0 0 14px' }}>
            {job.title}
          </h1>
          {job.summary && <p style={{ fontSize: '1.08rem', lineHeight: 1.65, color: '#475569', margin: 0 }}>{job.summary}</p>}
        </div>
      </section>

      <section style={{ maxWidth: '920px', margin: '0 auto', padding: '40px 24px 72px', display: 'grid', gap: '28px' }}>
        {job.responsibilities?.length > 0 && (
          <div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700, margin: '0 0 12px' }}>Key Responsibilities</h2>
            <ul style={{ margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px', color: '#334155', lineHeight: 1.6 }}>
              {job.responsibilities.map((r, i) => <li key={i}>{r}</li>)}
            </ul>
          </div>
        )}

        {job.requirements?.length > 0 && (
          <div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700, margin: '0 0 12px' }}>Requirements</h2>
            <ul style={{ margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px', color: '#334155', lineHeight: 1.6 }}>
              {job.requirements.map((r, i) => <li key={i}>{r}</li>)}
            </ul>
          </div>
        )}

        {job.benefits?.length > 0 && (
          <div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700, margin: '0 0 12px' }}>Benefits & Perks</h2>
            <ul style={{ margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px', color: '#334155', lineHeight: 1.6 }}>
              {job.benefits.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </div>
        )}

        <div id="apply-now" style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '18px', padding: '28px' }}>
          <h2 style={{ margin: '0 0 6px', fontSize: '1.35rem', fontWeight: 700 }}>Apply for {job.title}</h2>
          <p style={{ margin: '0 0 20px', fontSize: '14px', color: '#64748B' }}>
            {job.status !== 'OPEN' && !isPreview ? 'This position is currently closed.' : 'Fill out your details below and attach your resume (PDF/DOC/DOCX).'}
          </p>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '12px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
              <input required placeholder="Full Name *" value={name} onChange={(e) => setName(e.target.value)} style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1' }} />
              <input required type="email" placeholder="Email Address *" value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1' }} />
              <input placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1' }} />
              <input placeholder="Total Experience (e.g. 4 years)" value={experience} onChange={(e) => setExperience(e.target.value)} style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1' }} />
            </div>
            <input placeholder="LinkedIn / Portfolio URL" value={linkedinUrl} onChange={(e) => setLinkedinUrl(e.target.value)} style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1' }} />
            <textarea rows={3} placeholder="Short Cover Note" value={coverNote} onChange={(e) => setCoverNote(e.target.value)} style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1' }} />
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#475569', marginBottom: '6px' }}>Resume (PDF, DOC, DOCX — max 5MB)</label>
              <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => setResume(e.target.files?.[0] || null)} />
            </div>
            <div>
              <button
                type="submit"
                disabled={submitting || isPreview || job.status !== 'OPEN'}
                style={{ padding: '12px 28px', borderRadius: '9999px', border: 'none', background: '#1582C6', color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}
              >
                {submitting ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
            {result && (
              <p style={{ margin: 0, fontWeight: 600, fontSize: '14px', color: result.ok ? '#059669' : '#DC2626' }}>{result.msg}</p>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
