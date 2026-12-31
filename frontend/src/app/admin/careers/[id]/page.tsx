import React from 'react';
import { notFound, redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/cms/auth';
import { getJobById } from '@/lib/cms/db';
import { JobSplitEditor } from './JobSplitEditor';

export const dynamic = 'force-dynamic';

export default async function AdminJobEditPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');
  const { id } = await params;
  const job = getJobById(id);
  if (!job) notFound();
  return <JobSplitEditor initial={job} />;
}
