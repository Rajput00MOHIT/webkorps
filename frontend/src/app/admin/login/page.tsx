'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@webkorps.com');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/cms/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json?.error || 'Invalid credentials');
      } else {
        router.push('/admin');
        router.refresh();
      }
    } catch {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F8FAFC', padding: '24px', fontFamily: 'var(--font-inter, Inter, sans-serif)' }}>
      <div style={{ width: '100%', maxWidth: '400px', background: '#FFFFFF', borderRadius: '18px', border: '1px solid #E2E8F0', padding: '32px', boxShadow: '0 14px 40px rgba(15, 23, 42, 0.06)' }}>
        <div style={{ marginBottom: '22px' }}>
          <span style={{ background: '#1582C6', color: '#FFFFFF', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 700 }}>
            WEBKORPS CMS
          </span>
          <h1 style={{ margin: '12px 0 4px', fontSize: '22px', fontWeight: 800, color: '#0F172A' }}>Admin Sign In</h1>
          <p style={{ margin: 0, fontSize: '13px', color: '#64748B' }}>Manage Blogs, Case Studies, Careers & Applications.</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#475569', marginBottom: '5px' }}>Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #CBD5E1', fontSize: '14px' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#475569', marginBottom: '5px' }}>Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #CBD5E1', fontSize: '14px' }}
            />
          </div>
          {error && <p style={{ margin: 0, fontSize: '13px', color: '#DC2626', fontWeight: 600 }}>{error}</p>}
          <button
            type="submit"
            disabled={loading}
            style={{ marginTop: '4px', padding: '11px', borderRadius: '9px', border: 'none', background: '#1582C6', color: '#FFFFFF', fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
