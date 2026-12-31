'use client';

import React, { useState } from 'react';
import { Download } from 'lucide-react';
import type { ApplicationStatus, CmsApplication } from '@/lib/cms/types';

export function ApplicationsClient({ initialItems }: { initialItems: CmsApplication[] }) {
  const [items, setItems] = useState(initialItems);
  const [statusFilter, setStatusFilter] = useState<'ALL' | ApplicationStatus>('ALL');

  const filtered = items.filter((a) => statusFilter === 'ALL' || a.status === statusFilter);

  async function updateApp(id: string, patch: { status?: ApplicationStatus; notes?: string }) {
    const res = await fetch(`/api/cms/applications/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    });
    const json = await res.json();
    if (res.ok && json.item) {
      setItems((prev) => prev.map((x) => (x.id === id ? json.item : x)));
    }
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '28px 24px' }}>
      <h1 style={{ margin: '0 0 6px', fontSize: '24px', fontWeight: 800 }}>Candidate Applications</h1>
      <p style={{ margin: '0 0 18px', fontSize: '13px', color: '#64748B' }}>Review applicants, download resumes, and track hiring stages.</p>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
        {(['ALL', 'NEW', 'SHORTLISTED', 'INTERVIEW', 'HIRED', 'REJECTED'] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStatusFilter(s)}
            style={{ padding: '7px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', background: statusFilter === s ? '#0F172A' : '#FFFFFF', color: statusFilter === s ? '#FFFFFF' : '#334155', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
          >
            {s}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filtered.length === 0 ? (
          <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '14px', padding: '32px', textAlign: 'center', color: '#64748B' }}>
            No applications found.
          </div>
        ) : (
          filtered.map((app) => (
            <div key={app.id} style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '14px', padding: '18px 20px', display: 'grid', gridTemplateColumns: '1fr 280px', gap: '16px', alignItems: 'start' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <strong style={{ fontSize: '16px' }}>{app.name}</strong>
                  <span style={{ fontSize: '12px', color: '#1582C6', fontWeight: 700, background: '#EFF8FF', padding: '3px 10px', borderRadius: '9999px' }}>{app.jobTitle}</span>
                  <span style={{ fontSize: '12px', color: '#64748B' }}>{new Date(app.createdAt).toLocaleString()}</span>
                </div>
                <div style={{ fontSize: '13px', color: '#475569', marginTop: '6px' }}>
                  {app.email} {app.phone ? `• ${app.phone}` : ''} {app.experience ? `• ${app.experience}` : ''}
                </div>
                {app.linkedinUrl && (
                  <div style={{ marginTop: '4px', fontSize: '13px' }}>
                    <a href={app.linkedinUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#1582C6' }}>{app.linkedinUrl}</a>
                  </div>
                )}
                {app.coverNote && <p style={{ margin: '10px 0 0', fontSize: '13px', color: '#334155', lineHeight: 1.5 }}>{app.coverNote}</p>}
                {app.resumeName && (
                  <a
                    href={`/api/cms/applications/${app.id}/resume`}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginTop: '10px', padding: '6px 12px', borderRadius: '8px', background: '#F8FAFC', border: '1px solid #CBD5E1', color: '#0F172A', fontSize: '12px', fontWeight: 600, textDecoration: 'none' }}
                  >
                    <Download size={13} /> Download {app.resumeName}
                  </a>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <select
                  value={app.status}
                  onChange={(e) => updateApp(app.id, { status: e.target.value as ApplicationStatus })}
                  style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', fontWeight: 700 }}
                >
                  <option value="NEW">NEW</option>
                  <option value="SHORTLISTED">SHORTLISTED</option>
                  <option value="INTERVIEW">INTERVIEW</option>
                  <option value="HIRED">HIRED</option>
                  <option value="REJECTED">REJECTED</option>
                </select>
                <textarea
                  rows={2}
                  placeholder="Internal recruiter notes..."
                  defaultValue={app.notes}
                  onBlur={(e) => updateApp(app.id, { notes: e.target.value })}
                  style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '12px' }}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
