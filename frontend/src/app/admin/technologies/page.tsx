import React from 'react';
import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/cms/auth';
import { listTechnologies } from '@/lib/cms/db';
import { AdminShell } from '../AdminShell';
import { TechnologiesDashboardClient } from './TechnologiesDashboardClient';

export const dynamic = 'force-dynamic';

export default async function AdminTechnologiesPage() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');
  return (
    <AdminShell userEmail={session.email}>
      <TechnologiesDashboardClient initialItems={listTechnologies(false)} />
    </AdminShell>
  );
}
