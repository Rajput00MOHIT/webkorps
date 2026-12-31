import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getAdminSession } from '@/lib/cms/auth';
import { createJob, listJobs } from '@/lib/cms/db';

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  return NextResponse.json({ items: listJobs(false) });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const created = createJob({
    title: String(body?.title || 'New Job Opening'),
    department: body?.department ? String(body.department) : undefined,
    location: body?.location ? String(body.location) : undefined,
  });
  revalidatePath('/careers');
  return NextResponse.json({ item: created }, { status: 201 });
}
