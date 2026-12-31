import React from 'react';
import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/cms/auth';
import { listEvents } from '@/lib/cms/db';
import { AdminShell } from '../AdminShell';
import { EventsClient } from './EventsClient';

export const dynamic = 'force-dynamic';

export default async function AdminEventsPage() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');
  return (
    <AdminShell userEmail={session.email}>
      <EventsClient initialItems={listEvents(false)} />
    </AdminShell>
  );
}
