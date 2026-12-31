import React from 'react';
import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/cms/auth';
import { listJobs } from '@/lib/cms/db';
import { AdminShell } from '../AdminShell';
import { CareersClient } from './CareersClient';

export const dynamic = 'force-dynamic';

export default async function AdminCareersPage() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');
  return (
    <AdminShell userEmail={session.email}>
      <CareersClient initialItems={listJobs(false)} />
    </AdminShell>
  );
}
