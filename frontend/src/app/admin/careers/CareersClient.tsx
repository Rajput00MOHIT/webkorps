'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ExternalLink, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import type { CmsJob } from '@/lib/cms/types';

export function CareersClient({ initialItems }: { initialItems: CmsJob[] }) {
  const router = useRouter();
  const [items, setItems] = useState(initialItems);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'ALL' | 'DRAFT' | 'OPEN' | 'CLOSED'>('ALL');

  const filtered = useMemo(
    () =>
      items.filter((j) => {
        const sOk = filter === 'ALL' || j.status === filter;
        const qOk =
          !search ||
          j.title.toLowerCase().includes(search.toLowerCase()) ||
          j.department.toLowerCase().includes(search.toLowerCase()) ||
          j.location.toLowerCase().includes(search.toLowerCase());
        return sOk && qOk;
      }),
    [items, search, filter]
  );

  async function handleCreate() {
    const title = window.prompt('Job Title:', 'Senior Full-Stack Engineer');
    if (!title) return;
    const res = await fetch('/api/cms/jobs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    const json = await res.json();
    if (res.ok && json.item?.id) router.push(`/admin/careers/${json.item.id}`);
  }

  async function handleDelete(id: string, title: string) {
    if (!window.confirm(`Delete job "${title}"?`)) return;
    const res = await fetch(`/api/cms/jobs/${id}`, { method: 'DELETE' });
    if (res.ok) setItems((p) => p.filter((x) => x.id !== id));
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '28px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 800 }}>Careers & Jobs</h1>
          <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#64748B' }}>Publish open positions and receive candidate applications.</p>
        </div>
        <button
          type="button"
          onClick={handleCreate}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '10px 16px', borderRadius: '9px', border: 'none', background: '#1582C6', color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}
        >
          <Plus size={16} /> Post New Job
        </button>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '16px', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: '1 1 240px' }}>
          <Search size={15} style={{ position: 'absolute', left: '12px', top: '11px', color: '#94A3B8' }} />
          <input
            placeholder="Search jobs by title, department, or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', padding: '9px 12px 9px 36px', borderRadius: '9px', border: '1px solid #CBD5E1', fontSize: '14px' }}
          />
        </div>
        {(['ALL', 'DRAFT', 'OPEN', 'CLOSED'] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setFilter(s)}
            style={{ padding: '8px 14px', borderRadius: '9px', border: '1px solid #CBD5E1', background: filter === s ? '#0F172A' : '#FFFFFF', color: filter === s ? '#FFFFFF' : '#334155', fontWeight: 600, fontSize: '13px', cursor: 'pointer' }}
          >
            {s}
          </button>
        ))}
      </div>

      <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '14px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
          <thead>
            <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', fontSize: '12px', color: '#64748B', textTransform: 'uppercase' }}>
              <th style={{ padding: '12px 16px' }}>Role Title</th>
              <th style={{ padding: '12px 16px' }}>Department</th>
              <th style={{ padding: '12px 16px' }}>Location</th>
              <th style={{ padding: '12px 16px' }}>Status</th>
              <th style={{ padding: '12px 16px', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ padding: '32px', textAlign: 'center', color: '#64748B' }}>
                  No jobs posted yet. Click “Post New Job” to create one.
                </td>
              </tr>
            ) : (
              filtered.map((j) => (
                <tr key={j.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 700 }}>{j.title}</td>
                  <td style={{ padding: '14px 16px', color: '#475569' }}>{j.department}</td>
                  <td style={{ padding: '14px 16px', color: '#475569' }}>{j.location} ({j.workMode})</td>
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{ padding: '3px 10px', borderRadius: '9999px', fontSize: '11px', fontWeight: 700, background: j.status === 'OPEN' ? '#ECFDF5' : '#F1F5F9', color: j.status === 'OPEN' ? '#059669' : '#475569' }}>
                      {j.status}
                    </span>
                  </td>
                  <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', gap: '8px' }}>
                      <Link href={`/admin/careers/${j.id}`} style={{ padding: '6px 12px', borderRadius: '8px', background: '#EFF8FF', color: '#1582C6', fontWeight: 600, fontSize: '12px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Pencil size={13} /> Edit
                      </Link>
                      {j.status === 'OPEN' && (
                        <Link href={`/careers/${j.slug}`} target="_blank" style={{ padding: '6px 10px', borderRadius: '8px', border: '1px solid #E2E8F0', color: '#059669', display: 'inline-flex', alignItems: 'center' }}>
                          <ExternalLink size={13} />
                        </Link>
                      )}
                      <button type="button" onClick={() => handleDelete(j.id, j.title)} style={{ padding: '6px 10px', borderRadius: '8px', border: '1px solid #FECACA', background: '#FEF2F2', color: '#DC2626', cursor: 'pointer' }}>
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
