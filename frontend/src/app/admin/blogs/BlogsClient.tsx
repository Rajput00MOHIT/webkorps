'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ExternalLink, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import type { CmsBlog } from '@/lib/cms/types';

export function BlogsClient({ initialItems }: { initialItems: CmsBlog[] }) {
  const router = useRouter();
  const [items, setItems] = useState(initialItems);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'ALL' | 'DRAFT' | 'PUBLISHED'>('ALL');

  const filtered = useMemo(
    () =>
      items.filter((b) => {
        const sOk = filter === 'ALL' || b.status === filter;
        const qOk = !search || b.title.toLowerCase().includes(search.toLowerCase()) || b.category.toLowerCase().includes(search.toLowerCase());
        return sOk && qOk;
      }),
    [items, search, filter]
  );

  async function handleCreate() {
    const title = window.prompt('New Blog Title:', 'Engineering Scalable Systems at Webkorps');
    if (!title) return;
    const res = await fetch('/api/cms/blogs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    const json = await res.json();
    if (res.ok && json.item?.id) router.push(`/admin/blogs/${json.item.id}`);
  }

  async function handleDelete(id: string, title: string) {
    if (!window.confirm(`Delete "${title}"?`)) return;
    const res = await fetch(`/api/cms/blogs/${id}`, { method: 'DELETE' });
    if (res.ok) setItems((p) => p.filter((x) => x.id !== id));
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '28px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 800 }}>Blogs & Insights</h1>
          <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#64748B' }}>Create and publish articles with live preview.</p>
        </div>
        <button
          type="button"
          onClick={handleCreate}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '10px 16px', borderRadius: '9px', border: 'none', background: '#1582C6', color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}
        >
          <Plus size={16} /> New Article
        </button>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '16px', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: '1 1 240px' }}>
          <Search size={15} style={{ position: 'absolute', left: '12px', top: '11px', color: '#94A3B8' }} />
          <input
            placeholder="Search by title or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', padding: '9px 12px 9px 36px', borderRadius: '9px', border: '1px solid #CBD5E1', fontSize: '14px' }}
          />
        </div>
        {(['ALL', 'DRAFT', 'PUBLISHED'] as const).map((s) => (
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
              <th style={{ padding: '12px 16px' }}>Title</th>
              <th style={{ padding: '12px 16px' }}>Category</th>
              <th style={{ padding: '12px 16px' }}>Status</th>
              <th style={{ padding: '12px 16px' }}>Updated</th>
              <th style={{ padding: '12px 16px', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ padding: '32px', textAlign: 'center', color: '#64748B' }}>
                  No articles yet. Click “New Article” to create your first post.
                </td>
              </tr>
            ) : (
              filtered.map((b) => (
                <tr key={b.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 700 }}>{b.title}</td>
                  <td style={{ padding: '14px 16px', color: '#475569' }}>{b.category}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{ padding: '3px 10px', borderRadius: '9999px', fontSize: '11px', fontWeight: 700, background: b.status === 'PUBLISHED' ? '#ECFDF5' : '#F1F5F9', color: b.status === 'PUBLISHED' ? '#059669' : '#475569' }}>
                      {b.status}
                    </span>
                  </td>
                  <td style={{ padding: '14px 16px', color: '#64748B' }}>{new Date(b.updatedAt).toLocaleDateString()}</td>
                  <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', gap: '8px' }}>
                      <Link href={`/admin/blogs/${b.id}`} style={{ padding: '6px 12px', borderRadius: '8px', background: '#EFF8FF', color: '#1582C6', fontWeight: 600, fontSize: '12px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Pencil size={13} /> Edit
                      </Link>
                      {b.status === 'PUBLISHED' && (
                        <Link href={`/insights/${b.slug}`} target="_blank" style={{ padding: '6px 10px', borderRadius: '8px', border: '1px solid #E2E8F0', color: '#059669', display: 'inline-flex', alignItems: 'center' }}>
                          <ExternalLink size={13} />
                        </Link>
                      )}
                      <button type="button" onClick={() => handleDelete(b.id, b.title)} style={{ padding: '6px 10px', borderRadius: '8px', border: '1px solid #FECACA', background: '#FEF2F2', color: '#DC2626', cursor: 'pointer' }}>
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
