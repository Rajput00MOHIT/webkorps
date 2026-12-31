'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Copy, ExternalLink, Pencil, Plus, Search, Star, Trash2 } from 'lucide-react';
import type { CmsEvent } from '@/lib/cms/types';

function computeLifecycle(e: CmsEvent): string {
  if (e.status !== 'PUBLISHED') return e.status;
  const today = new Date().toISOString().slice(0, 10);
  if (e.endDate && e.endDate < today) return 'COMPLETED';
  if (e.startDate && e.startDate <= today && (!e.endDate || e.endDate >= today)) return 'ONGOING';
  return 'UPCOMING';
}

export function EventsClient({ initialItems }: { initialItems: CmsEvent[] }) {
  const router = useRouter();
  const [items, setItems] = useState<CmsEvent[]>(initialItems);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [statusTab, setStatusTab] = useState<'ALL' | 'DRAFT' | 'UPCOMING' | 'ONGOING' | 'COMPLETED' | 'CANCELLED' | 'ARCHIVED'>('ALL');

  const filtered = useMemo(() => {
    return items.filter((e) => {
      const lifecycle = computeLifecycle(e);
      const sOk = statusTab === 'ALL' || lifecycle === statusTab;
      const tOk = typeFilter === 'ALL' || e.eventType === typeFilter;
      const qOk =
        !search ||
        e.name.toLowerCase().includes(search.toLowerCase()) ||
        e.location.toLowerCase().includes(search.toLowerCase()) ||
        e.eventType.toLowerCase().includes(search.toLowerCase());
      return sOk && tOk && qOk;
    });
  }, [items, search, typeFilter, statusTab]);

  async function handleCreate() {
    const name = window.prompt('Event Name:', 'GITEX Global 2027');
    if (!name) return;
    const res = await fetch('/api/cms/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    });
    const json = await res.json();
    if (res.ok && json.item?.id) router.push(`/admin/events/${json.item.id}`);
  }

  async function handleDuplicate(id: string) {
    const res = await fetch(`/api/cms/events/${id}/duplicate`, { method: 'POST' });
    const json = await res.json();
    if (res.ok && json.item) setItems((prev) => [json.item, ...prev]);
  }

  async function handleStatusChange(id: string, status: CmsEvent['status']) {
    const res = await fetch(`/api/cms/events/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    const json = await res.json();
    if (res.ok && json.item) {
      setItems((prev) => prev.map((x) => (x.id === id ? json.item : x)));
    }
  }

  async function handleDelete(id: string, name: string) {
    if (!window.confirm(`Delete event "${name}"?`)) return;
    const res = await fetch(`/api/cms/events/${id}`, { method: 'DELETE' });
    if (res.ok) setItems((prev) => prev.filter((x) => x.id !== id));
  }

  return (
    <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '28px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 800 }}>Events</h1>
          <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#64748B' }}>
            Manage conferences, exhibitions, webinars, featured upcoming events, and footer links.
          </p>
        </div>
        <button
          type="button"
          onClick={handleCreate}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '10px 16px', borderRadius: '9px', border: 'none', background: '#1582C6', color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}
        >
          <Plus size={16} /> Create Event
        </button>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '14px', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: '1 1 240px' }}>
          <Search size={15} style={{ position: 'absolute', left: '12px', top: '11px', color: '#94A3B8' }} />
          <input
            placeholder="Search by event name, city, or type..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', padding: '9px 12px 9px 36px', borderRadius: '9px', border: '1px solid #CBD5E1', fontSize: '14px' }}
          />
        </div>
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} style={{ padding: '8px 12px', borderRadius: '9px', border: '1px solid #CBD5E1', fontSize: '13px' }}>
          <option value="ALL">All Types</option>
          {['Conference', 'Exhibition', 'Trade Show', 'Webinar', 'Workshop', 'Summit', 'Networking Event', 'Other'].map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
        {(['ALL', 'DRAFT', 'UPCOMING', 'ONGOING', 'COMPLETED', 'CANCELLED', 'ARCHIVED'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setStatusTab(tab)}
            style={{ padding: '7px 13px', borderRadius: '8px', border: '1px solid #CBD5E1', background: statusTab === tab ? '#0F172A' : '#FFFFFF', color: statusTab === tab ? '#FFFFFF' : '#334155', fontWeight: 600, fontSize: '12px', cursor: 'pointer' }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '14px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
          <thead>
            <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', fontSize: '12px', color: '#64748B', textTransform: 'uppercase' }}>
              <th style={{ padding: '12px 16px' }}>Event</th>
              <th style={{ padding: '12px 16px' }}>Type</th>
              <th style={{ padding: '12px 16px' }}>Location & Dates</th>
              <th style={{ padding: '12px 16px' }}>Status</th>
              <th style={{ padding: '12px 16px', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ padding: '32px', textAlign: 'center', color: '#64748B' }}>
                  No events match this filter.
                </td>
              </tr>
            ) : (
              filtered.map((ev) => {
                const lifecycle = computeLifecycle(ev);
                return (
                  <tr key={ev.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}>
                        {ev.isFeatured && <span title="Primary Featured Event" style={{ display: 'inline-flex' }}><Star size={14} fill="#F59E0B" color="#F59E0B" /></span>}
                        <span>{ev.name}</span>
                      </div>
                      <div style={{ fontSize: '12px', color: '#64748B' }}>/events/{ev.slug}</div>
                    </td>
                    <td style={{ padding: '14px 16px', color: '#475569' }}>{ev.eventType}</td>
                    <td style={{ padding: '14px 16px', color: '#475569', fontSize: '13px' }}>
                      <div>{ev.location || 'TBA'}</div>
                      <div style={{ fontSize: '12px', color: '#64748B' }}>{ev.startDate || '—'} {ev.endDate ? `→ ${ev.endDate}` : ''}</div>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ padding: '3px 10px', borderRadius: '9999px', fontSize: '11px', fontWeight: 700, background: ev.status === 'PUBLISHED' ? '#ECFDF5' : ev.status === 'CANCELLED' ? '#FEF2F2' : '#F1F5F9', color: ev.status === 'PUBLISHED' ? '#059669' : ev.status === 'CANCELLED' ? '#DC2626' : '#475569' }}>
                        {lifecycle}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                        <Link href={`/admin/events/${ev.id}`} style={{ padding: '6px 11px', borderRadius: '8px', background: '#EFF8FF', color: '#1582C6', fontWeight: 600, fontSize: '12px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <Pencil size={12} /> Edit
                        </Link>
                        <button type="button" onClick={() => handleDuplicate(ev.id)} title="Duplicate" style={{ padding: '6px 9px', borderRadius: '8px', border: '1px solid #E2E8F0', background: '#FFFFFF', cursor: 'pointer' }}>
                          <Copy size={12} />
                        </button>
                        {ev.status === 'PUBLISHED' ? (
                          <button type="button" onClick={() => handleStatusChange(ev.id, 'DRAFT')} style={{ padding: '6px 9px', borderRadius: '8px', border: '1px solid #E2E8F0', background: '#FFFFFF', fontSize: '11px', fontWeight: 600, cursor: 'pointer' }}>
                            Unpublish
                          </button>
                        ) : (
                          <button type="button" onClick={() => handleStatusChange(ev.id, 'PUBLISHED')} style={{ padding: '6px 9px', borderRadius: '8px', border: 'none', background: '#059669', color: '#FFFFFF', fontSize: '11px', fontWeight: 600, cursor: 'pointer' }}>
                            Publish
                          </button>
                        )}
                        {ev.status !== 'ARCHIVED' && (
                          <button type="button" onClick={() => handleStatusChange(ev.id, 'ARCHIVED')} style={{ padding: '6px 9px', borderRadius: '8px', border: '1px solid #E2E8F0', background: '#FFFFFF', fontSize: '11px', cursor: 'pointer' }}>
                            Archive
                          </button>
                        )}
                        {(ev.status === 'PUBLISHED' || ev.status === 'CANCELLED') && (
                          <Link href={`/events/${ev.slug}`} target="_blank" style={{ padding: '6px 9px', borderRadius: '8px', border: '1px solid #E2E8F0', color: '#059669', display: 'inline-flex', alignItems: 'center' }}>
                            <ExternalLink size={12} />
                          </Link>
                        )}
                        <button type="button" onClick={() => handleDelete(ev.id, ev.name)} style={{ padding: '6px 9px', borderRadius: '8px', border: '1px solid #FECACA', background: '#FEF2F2', color: '#DC2626', cursor: 'pointer' }}>
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
