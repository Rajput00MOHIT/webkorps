import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/cms/auth';
import { listApplications } from '@/lib/cms/db';

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  return NextResponse.json({ items: listApplications() });
}
