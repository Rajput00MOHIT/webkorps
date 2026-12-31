import React from 'react';
import { notFound, redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/cms/auth';
import { getEventById } from '@/lib/cms/db';
import { EventSplitEditor } from './EventSplitEditor';

export const dynamic = 'force-dynamic';

export default async function AdminEventEditPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');
  const { id } = await params;
  const event = getEventById(id);
  if (!event) notFound();
  return <EventSplitEditor initial={event} />;
}
