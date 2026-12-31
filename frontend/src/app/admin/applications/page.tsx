import React from 'react';
import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/cms/auth';
import { listApplications } from '@/lib/cms/db';
import { AdminShell } from '../AdminShell';
import { ApplicationsClient } from './ApplicationsClient';

export const dynamic = 'force-dynamic';

export default async function AdminApplicationsPage() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');
  return (
    <AdminShell userEmail={session.email}>
      <ApplicationsClient initialItems={listApplications()} />
    </AdminShell>
  );
}
