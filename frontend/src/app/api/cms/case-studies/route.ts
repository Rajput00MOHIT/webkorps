import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getAdminSession } from '@/lib/cms/auth';
import { createCaseStudy, listCaseStudies } from '@/lib/cms/db';

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  return NextResponse.json({ items: listCaseStudies(false) });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const created = createCaseStudy({
    title: String(body?.title || 'New Case Study'),
    client: body?.client ? String(body.client) : undefined,
    industry: body?.industry ? String(body.industry) : undefined,
  });
  revalidatePath('/case-studies');
  return NextResponse.json({ item: created }, { status: 201 });
}
