'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Archive, Copy, Edit3, ExternalLink, Plus, Search, Trash2 } from 'lucide-react';
import type { CmsTechnology, TechnologyStatus } from '@/lib/cms/types';

const DEFAULT_CATEGORIES = [
  'Frontend Development',
  'Backend Development',
  'Mobile App Development',
  'Database Technologies',
  'Cloud & DevOps',
  'AI & Machine Learning',
  'E-Commerce',
  'Enterprise Technologies',
];

export function TechnologiesDashboardClient({ initialItems }: { initialItems: CmsTechnology[] }) {
  const router = useRouter();
  const [items, setItems] = useState<CmsTechnology[]>(initialItems);
  const [statusFilter, setStatusFilter] = useState<'ALL' | TechnologyStatus>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [search, setSearch] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('Backend Development');
  const [newDesc, setNewDesc] = useState('');
  const [busy, setBusy] = useState(false);

  const categories = useMemo(() => {
    const set = new Set(DEFAULT_CATEGORIES);
    items.forEach((i) => i.category && set.add(i.category));
    return Array.from(set);
  }, [items]);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      if (statusFilter !== 'ALL' && item.status !== statusFilter) return false;
      if (categoryFilter !== 'ALL' && item.category !== categoryFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.slug.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [items, statusFilter, categoryFilter, search]);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!newName.trim()) return;
    setBusy(true);
    try {
      const res = await fetch('/api/cms/technologies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newName,
          category: newCategory,
          shortDescription: newDesc,
        }),
      });
      const json = await res.json();
      if (res.ok && json.item) {
        router.push(`/admin/technologies/${json.item.id}`);
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleDuplicate(id: string) {
    const res = await fetch(`/api/cms/technologies/${id}/duplicate`, { method: 'POST' });
    const json = await res.json();
    if (res.ok && json.item) {
      setItems((prev) => [json.item, ...prev]);
    }
  }

  async function handleStatus(id: string, status: TechnologyStatus) {
    const res = await fetch(`/api/cms/technologies/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    const json = await res.json();
    if (res.ok && json.item) {
      setItems((prev) => prev.map((i) => (i.id === id ? json.item : i)));
    }
  }

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Delete "${name}" permanently?`)) return;
    const res = await fetch(`/api/cms/technologies/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setItems((prev) => prev.filter((i) => i.id !== id));
    }
  }

  return (
    <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '28px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '22px' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 800 }}>Technologies</h1>
          <p style={{ margin: '4px 0 0', fontSize: '14px', color: '#64748B' }}>
            Manage individual technology detail pages, hero sections, and /technologies/[slug] routing.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowCreate(true)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            padding: '10px 18px',
            borderRadius: '10px',
            border: 'none',
            background: '#1582C6',
            color: '#FFFFFF',
            fontSize: '13px',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          <Plus size={16} /> Add Technology
        </button>
      </div>

      {/* Status Tabs + Search + Category Filter */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {(['ALL', 'PUBLISHED', 'DRAFT', 'SCHEDULED', 'ARCHIVED'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              style={{
                padding: '7px 14px',
                borderRadius: '9999px',
                border: statusFilter === st ? '1px solid #1582C6' : '1px solid #E2E8F0',
                background: statusFilter === st ? '#EFF8FF' : '#FFFFFF',
                color: statusFilter === st ? '#1582C6' : '#475569',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {st === 'ALL' ? `All (${items.length})` : `${st} (${items.filter((i) => i.status === st).length})`}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search technologies..."
              style={{ padding: '8px 12px 8px 30px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', minWidth: '220px' }}
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', background: '#FFFFFF' }}
          >
            <option value="ALL">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Listing Table */}
      <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '14px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', fontSize: '11px', textTransform: 'uppercase', color: '#64748B' }}>
              <th style={{ padding: '12px 16px' }}>Technology</th>
              <th style={{ padding: '12px 16px' }}>Slug</th>
              <th style={{ padding: '12px 16px' }}>Category</th>
              <th style={{ padding: '12px 16px' }}>Status</th>
              <th style={{ padding: '12px 16px' }}>Updated</th>
              <th style={{ padding: '12px 16px', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((tech) => (
              <tr key={tech.id} style={{ borderBottom: '1px solid #F1F5F9', fontSize: '13px' }}>
                <td style={{ padding: '12px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {tech.logoUrl ? (
                      <img src={tech.logoUrl} alt={tech.name} style={{ width: '32px', height: '32px', objectFit: 'contain', borderRadius: '6px', background: '#F8FAFC', padding: '3px', border: '1px solid #E2E8F0' }} />
                    ) : (
                      <div style={{ width: '32px', height: '32px', borderRadius: '6px', background: '#EFF8FF', color: '#1582C6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '12px' }}>
                        {tech.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <strong style={{ color: '#0F172A' }}>{tech.name}</strong>
                  </div>
                </td>
                <td style={{ padding: '12px 16px', color: '#475569', fontFamily: 'monospace', fontSize: '12px' }}>
                  /technologies/{tech.slug}
                </td>
                <td style={{ padding: '12px 16px', color: '#475569' }}>{tech.category}</td>
                <td style={{ padding: '12px 16px' }}>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      padding: '3px 9px',
                      borderRadius: '9999px',
                      background: tech.status === 'PUBLISHED' ? '#ECFDF5' : tech.status === 'SCHEDULED' ? '#EFF6FF' : '#F1F5F9',
                      color: tech.status === 'PUBLISHED' ? '#059669' : tech.status === 'SCHEDULED' ? '#1D4ED8' : '#475569',
                    }}
                  >
                    {tech.status}
                  </span>
                </td>
                <td style={{ padding: '12px 16px', color: '#64748B', fontSize: '12px' }}>
                  {new Date(tech.updatedAt).toLocaleDateString()}
                </td>
                <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                  <div style={{ display: 'inline-flex', gap: '6px', alignItems: 'center' }}>
                    <Link href={`/admin/technologies/${tech.id}`} style={{ padding: '5px 10px', borderRadius: '6px', background: '#EFF8FF', color: '#1582C6', textDecoration: 'none', fontSize: '12px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Edit3 size={12} /> Edit
                    </Link>
                    {tech.status === 'PUBLISHED' && (
                      <Link href={`/technologies/${tech.slug}`} target="_blank" style={{ padding: '5px 8px', borderRadius: '6px', border: '1px solid #E2E8F0', color: '#334155', textDecoration: 'none', fontSize: '12px', display: 'inline-flex', alignItems: 'center' }} title="Preview Live">
                        <ExternalLink size={12} />
                      </Link>
                    )}
                    <button type="button" onClick={() => handleDuplicate(tech.id)} style={{ padding: '5px 8px', borderRadius: '6px', border: '1px solid #E2E8F0', background: '#FFFFFF', cursor: 'pointer', color: '#475569' }} title="Duplicate">
                      <Copy size={12} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStatus(tech.id, tech.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED')}
                      style={{ padding: '5px 9px', borderRadius: '6px', border: '1px solid #E2E8F0', background: '#FFFFFF', cursor: 'pointer', fontSize: '11px', fontWeight: 600, color: tech.status === 'PUBLISHED' ? '#475569' : '#059669' }}
                    >
                      {tech.status === 'PUBLISHED' ? 'Unpublish' : 'Publish'}
                    </button>
                    <button type="button" onClick={() => handleStatus(tech.id, 'ARCHIVED')} style={{ padding: '5px 8px', borderRadius: '6px', border: '1px solid #E2E8F0', background: '#FFFFFF', cursor: 'pointer', color: '#64748B' }} title="Archive">
                      <Archive size={12} />
                    </button>
                    <button type="button" onClick={() => handleDelete(tech.id, tech.name)} style={{ padding: '5px 8px', borderRadius: '6px', border: '1px solid #FECACA', background: '#FEF2F2', cursor: 'pointer', color: '#DC2626' }} title="Delete">
                      <Trash2 size={12} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} style={{ padding: '32px', textAlign: 'center', color: '#64748B' }}>
                  No technologies match the current filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add Technology Modal */}
      {showCreate && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, padding: '20px' }}>
          <form onSubmit={handleCreate} style={{ width: '100%', maxWidth: '460px', background: '#FFFFFF', borderRadius: '14px', padding: '24px', display: 'grid', gap: '12px', boxShadow: '0 24px 60px rgba(15, 23, 42, 0.25)' }}>
            <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>Add New Technology</h2>
            <div>
              <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Technology Name</label>
              <input required value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="e.g. Node.js, Flutter, Laravel" style={{ width: '100%', padding: '9px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
            </div>
            <div>
              <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Category</label>
              <input list="tech-categories-list" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} style={{ width: '100%', padding: '9px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
              <datalist id="tech-categories-list">
                {categories.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </div>
            <div>
              <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Short Description</label>
              <textarea rows={3} value={newDesc} onChange={(e) => setNewDesc(e.target.value)} placeholder="Build scalable, secure, and high-performance applications..." style={{ width: '100%', padding: '9px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '6px' }}>
              <button type="button" onClick={() => setShowCreate(false)} style={{ padding: '8px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', background: '#FFFFFF', cursor: 'pointer', fontWeight: 600 }}>Cancel</button>
              <button type="submit" disabled={busy} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: '#1582C6', color: '#FFFFFF', cursor: 'pointer', fontWeight: 700 }}>
                {busy ? 'Creating...' : 'Create & Open Visual Editor'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
