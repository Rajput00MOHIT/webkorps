import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/cms/auth';
import { duplicateEvent } from '@/lib/cms/db';

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const copy = duplicateEvent(id);
  if (!copy) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ item: copy }, { status: 201 });
}
