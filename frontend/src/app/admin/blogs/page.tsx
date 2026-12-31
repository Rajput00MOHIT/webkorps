import React from 'react';
import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/cms/auth';
import { listBlogs } from '@/lib/cms/db';
import { AdminShell } from '../AdminShell';
import { BlogsClient } from './BlogsClient';

export const dynamic = 'force-dynamic';

export default async function AdminBlogsPage() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');
  return (
    <AdminShell userEmail={session.email}>
      <BlogsClient initialItems={listBlogs(false)} />
    </AdminShell>
  );
}
