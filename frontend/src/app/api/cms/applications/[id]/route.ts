import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/cms/auth';
import { updateApplication } from '@/lib/cms/db';

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const updated = updateApplication(id, {
    status: body?.status,
    notes: typeof body?.notes === 'string' ? body.notes : undefined,
  });
  if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ item: updated });
}
