import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getAdminSession } from '@/lib/cms/auth';
import { createEvent, listEvents } from '@/lib/cms/db';

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  return NextResponse.json({ items: listEvents(false) });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const created = createEvent({
    name: String(body?.name || 'New Event'),
    eventType: body?.eventType ? String(body.eventType) : undefined,
    city: body?.city ? String(body.city) : undefined,
    country: body?.country ? String(body.country) : undefined,
  });
  revalidatePath('/events');
  return NextResponse.json({ item: created }, { status: 201 });
}
