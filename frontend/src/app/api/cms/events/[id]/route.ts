import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getAdminSession } from '@/lib/cms/auth';
import { deleteEvent, getEventById, listEventRevisions, updateEvent } from '@/lib/cms/db';

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const item = getEventById(id);
  if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ item, revisions: listEventRevisions(id) });
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const summary =
    body?.status === 'PUBLISHED'
      ? 'Published event'
      : body?.status === 'CANCELLED'
      ? 'Marked cancelled'
      : body?.status === 'ARCHIVED'
      ? 'Archived event'
      : 'Saved draft';
  const updated = updateEvent(id, body, summary);
  if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  revalidatePath('/events');
  revalidatePath(`/events/${updated.slug}`);
  revalidatePath('/');
  return NextResponse.json({ item: updated, revisions: listEventRevisions(id) });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const existing = getEventById(id);
  const ok = deleteEvent(id);
  if (!ok) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  revalidatePath('/events');
  revalidatePath('/');
  if (existing) revalidatePath(`/events/${existing.slug}`);
  return NextResponse.json({ ok: true });
}
