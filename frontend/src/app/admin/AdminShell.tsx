'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Briefcase, Calendar, Cpu, FileText, FolderKanban, LayoutDashboard, LogOut, Users, ExternalLink } from 'lucide-react';

export function AdminShell({
  userEmail,
  children,
}: {
  userEmail: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { href: '/admin', label: 'Overview', icon: LayoutDashboard, exact: true },
    { href: '/admin/blogs', label: 'Blogs & Insights', icon: FileText },
    { href: '/admin/case-studies', label: 'Case Studies', icon: FolderKanban },
    { href: '/admin/careers', label: 'Careers & Jobs', icon: Briefcase },
    { href: '/admin/events', label: 'Events', icon: Calendar },
    { href: '/admin/technologies', label: 'Technologies', icon: Cpu },
    { href: '/admin/applications', label: 'Applications', icon: Users },
  ];

  async function handleLogout() {
    await fetch('/api/cms/auth/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFC', fontFamily: 'var(--font-inter, Inter, sans-serif)', color: '#0F172A' }}>
      <header style={{ background: '#FFFFFF', borderBottom: '1px solid #E2E8F0', position: 'sticky', top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 20px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <Link href="/admin" style={{ fontWeight: 800, fontSize: '16px', color: '#0F172A', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ background: '#1582C6', color: '#FFFFFF', padding: '3px 8px', borderRadius: '6px', fontSize: '12px' }}>WK</span>
              Webkorps CMS
            </Link>
            <nav style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {navItems.map((item) => {
                const active = item.exact ? pathname === item.href : pathname?.startsWith(item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '6px 12px',
                      borderRadius: '8px',
                      fontSize: '13px',
                      fontWeight: 600,
                      textDecoration: 'none',
                      background: active ? '#EFF8FF' : 'transparent',
                      color: active ? '#1582C6' : '#475569',
                    }}
                  >
                    <Icon size={14} /> {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '12px', color: '#64748B' }}>{userEmail}</span>
            <Link href="/" target="_blank" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '6px 10px', borderRadius: '8px', border: '1px solid #E2E8F0', fontSize: '12px', fontWeight: 600, color: '#334155', textDecoration: 'none' }}>
              <ExternalLink size={13} /> Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '6px 10px', borderRadius: '8px', border: '1px solid #E2E8F0', background: '#FFFFFF', fontSize: '12px', fontWeight: 600, color: '#475569', cursor: 'pointer' }}
            >
              <LogOut size={13} /> Logout
            </button>
          </div>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
