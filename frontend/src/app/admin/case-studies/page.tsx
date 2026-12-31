import React from 'react';
import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/cms/auth';
import { listCaseStudies } from '@/lib/cms/db';
import { AdminShell } from '../AdminShell';
import { CaseStudiesClient } from './CaseStudiesClient';

export const dynamic = 'force-dynamic';

export default async function AdminCaseStudiesPage() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');
  return (
    <AdminShell userEmail={session.email}>
      <CaseStudiesClient initialItems={listCaseStudies(false)} />
    </AdminShell>
  );
}
