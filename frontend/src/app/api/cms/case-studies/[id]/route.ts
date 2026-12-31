import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getAdminSession } from '@/lib/cms/auth';
import { deleteCaseStudy, getCaseStudyById, updateCaseStudy } from '@/lib/cms/db';

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const item = getCaseStudyById(id);
  if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ item });
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const updated = updateCaseStudy(id, body);
  if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  revalidatePath('/case-studies');
  revalidatePath(`/case-studies/${updated.slug}`);
  return NextResponse.json({ item: updated });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const existing = getCaseStudyById(id);
  const ok = deleteCaseStudy(id);
  if (!ok) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  revalidatePath('/case-studies');
  if (existing) revalidatePath(`/case-studies/${existing.slug}`);
  return NextResponse.json({ ok: true });
}
