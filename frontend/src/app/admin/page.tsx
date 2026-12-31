import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/cms/auth';
import { getCmsStats } from '@/lib/cms/db';
import { AdminShell } from './AdminShell';

export const dynamic = 'force-dynamic';

export default async function AdminOverviewPage() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');
  const stats = getCmsStats();

  const cards = [
    { label: 'Blogs & Insights', total: stats.totalBlogs, sub: `${stats.publishedBlogs} published`, href: '/admin/blogs', cta: 'Manage Blogs' },
    { label: 'Case Studies', total: stats.totalCaseStudies, sub: `${stats.publishedCaseStudies} published`, href: '/admin/case-studies', cta: 'Manage Case Studies' },
    { label: 'Careers & Jobs', total: stats.totalJobs, sub: `${stats.openJobs} open roles`, href: '/admin/careers', cta: 'Manage Jobs' },
    { label: 'Events', total: stats.totalEvents, sub: `${stats.publishedEvents} published`, href: '/admin/events', cta: 'Manage Events' },
    { label: 'Applications', total: stats.totalApplications, sub: `${stats.newApplications} new`, href: '/admin/applications', cta: 'Review Candidates' },
  ];

  return (
    <AdminShell userEmail={session.email}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 24px' }}>
        <h1 style={{ margin: '0 0 6px', fontSize: '28px', fontWeight: 800 }}>Webkorps Content Studio</h1>
        <p style={{ margin: '0 0 28px', color: '#64748B', fontSize: '15px' }}>
          Clean, structured publishing with real-time live preview.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '18px' }}>
          {cards.map((c) => (
            <div key={c.label} style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '22px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <span style={{ fontSize: '13px', fontWeight: 700, color: '#64748B' }}>{c.label}</span>
              <div style={{ fontSize: '34px', fontWeight: 800, color: '#0F172A' }}>{c.total}</div>
              <span style={{ fontSize: '13px', color: '#1582C6', fontWeight: 600 }}>{c.sub}</span>
              <Link
                href={c.href}
                style={{ marginTop: '8px', display: 'inline-block', padding: '8px 14px', borderRadius: '8px', background: '#EFF8FF', color: '#1582C6', fontWeight: 700, fontSize: '13px', textDecoration: 'none', textAlign: 'center' }}
              >
                {c.cta} →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
