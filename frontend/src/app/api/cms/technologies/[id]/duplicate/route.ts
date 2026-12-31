import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/cms/auth';
import { duplicateTechnology } from '@/lib/cms/db';

export async function POST(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getAdminSession();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await context.params;
  const item = duplicateTechnology(id);
  if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ item }, { status: 201 });
}
