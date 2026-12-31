'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';

export interface PublicJobSummary {
  id: string;
  slug: string;
  title: string;
  department: string;
  employmentType: string;
  workMode: string;
  location: string;
  experienceLabel: string;
  summary: string;
  skills: string[];
}

export const OpenPositions: React.FC<{ jobs: PublicJobSummary[] }> = ({ jobs }) => {
  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('ALL');
  const [loc, setLoc] = useState('ALL');
  const [type, setType] = useState('ALL');

  const departments = useMemo(() => Array.from(new Set(jobs.map((j) => j.department).filter(Boolean))), [jobs]);
  const locations = useMemo(() => Array.from(new Set(jobs.map((j) => j.location).filter(Boolean))), [jobs]);
  const types = useMemo(() => Array.from(new Set(jobs.map((j) => j.employmentType).filter(Boolean))), [jobs]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return jobs.filter((j) => {
      if (dept !== 'ALL' && j.department !== dept) return false;
      if (loc !== 'ALL' && j.location !== loc) return false;
      if (type !== 'ALL' && j.employmentType !== type) return false;
      if (q && !`${j.title} ${j.department} ${j.location} ${j.skills.join(' ')}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [jobs, search, dept, loc, type]);

  if (jobs.length === 0) return null;

  return (
    <section
      id="open-positions"
      aria-label="Open Positions at Webkorps"
      style={{ maxWidth: '1200px', margin: '0 auto', padding: '56px 24px 24px' }}
    >
      <div style={{ marginBottom: '28px' }}>
        <span
          style={{
            display: 'inline-block',
            padding: '4px 12px',
            borderRadius: '9999px',
            background: 'rgba(24, 135, 201, 0.1)',
            color: '#0369A1',
            fontSize: '0.8rem',
            fontWeight: 600,
            marginBottom: '8px',
          }}
        >
          Open Positions
        </span>
        <h2
          style={{
            fontFamily: 'var(--font-family-heading, "Plus Jakarta Sans", sans-serif)',
            fontSize: 'clamp(1.75rem, 3vw, 2.35rem)',
            fontWeight: 700,
            color: '#0F172A',
            margin: 0,
          }}
        >
          Explore Current <span style={{ color: '#1887C9' }}>Opportunities</span>
        </h2>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '24px' }}>
        <input
          type="search"
          placeholder="Search roles, skills, or locations..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: '1 1 240px', padding: '10px 14px', borderRadius: '10px', border: '1px solid #CBD5E1' }}
        />
        <select value={dept} onChange={(e) => setDept(e.target.value)} style={{ padding: '10px 14px', borderRadius: '10px', border: '1px solid #CBD5E1', background: '#fff' }}>
          <option value="ALL">All Departments</option>
          {departments.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
        <select value={loc} onChange={(e) => setLoc(e.target.value)} style={{ padding: '10px 14px', borderRadius: '10px', border: '1px solid #CBD5E1', background: '#fff' }}>
          <option value="ALL">All Locations</option>
          {locations.map((l) => <option key={l} value={l}>{l}</option>)}
        </select>
        <select value={type} onChange={(e) => setType(e.target.value)} style={{ padding: '10px 14px', borderRadius: '10px', border: '1px solid #CBD5E1', background: '#fff' }}>
          <option value="ALL">All Types</option>
          {types.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      {/* Job Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
        {filtered.map((job) => (
          <Link
            key={job.id}
            href={`/careers/${job.slug}`}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              padding: '22px',
              borderRadius: '18px',
              border: '1px solid #E2E8F0',
              background: '#FFFFFF',
              textDecoration: 'none',
              color: 'inherit',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ padding: '4px 10px', borderRadius: '9999px', background: 'rgba(24, 135, 201, 0.1)', color: '#0369A1', fontSize: '0.76rem', fontWeight: 600 }}>
                {job.department}
              </span>
              <span style={{ fontSize: '0.78rem', color: '#64748B', fontWeight: 500 }}>
                {job.employmentType} · {job.workMode}
              </span>
            </div>
            <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 700, color: '#0F172A' }}>{job.title}</h3>
            {job.summary && (
              <p style={{ margin: 0, fontSize: '0.9rem', color: '#475569', lineHeight: 1.6 }}>{job.summary}</p>
            )}
            <div style={{ marginTop: 'auto', paddingTop: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.84rem' }}>
              <span style={{ color: '#64748B' }}>{job.location} · {job.experienceLabel}</span>
              <span style={{ color: '#1887C9', fontWeight: 700 }}>View &amp; Apply →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
