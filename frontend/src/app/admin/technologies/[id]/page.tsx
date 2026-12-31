import React from 'react';
import { notFound, redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/cms/auth';
import { getTechnologyById } from '@/lib/cms/db';
import { TechnologySplitEditor } from './TechnologySplitEditor';

export const dynamic = 'force-dynamic';

export default async function AdminTechnologyEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');
  const { id } = await params;
  const item = getTechnologyById(id);
  if (!item) notFound();
  return <TechnologySplitEditor initial={item} />;
}
