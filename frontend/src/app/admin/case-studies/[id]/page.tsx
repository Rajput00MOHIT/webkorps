import React from 'react';
import { notFound, redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/cms/auth';
import { getCaseStudyById } from '@/lib/cms/db';
import { CaseStudySplitEditor } from './CaseStudySplitEditor';

export const dynamic = 'force-dynamic';

export default async function AdminCaseStudyEditPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');
  const { id } = await params;
  const study = getCaseStudyById(id);
  if (!study) notFound();
  return <CaseStudySplitEditor initial={study} />;
}
