import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getAdminSession } from '@/lib/cms/auth';
import { deleteBlog, getBlogById, updateBlog } from '@/lib/cms/db';

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const item = getBlogById(id);
  if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ item });
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const updated = updateBlog(id, body);
  if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  revalidatePath('/insights');
  revalidatePath('/blog');
  revalidatePath(`/insights/${updated.slug}`);
  return NextResponse.json({ item: updated });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const existing = getBlogById(id);
  const ok = deleteBlog(id);
  if (!ok) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  revalidatePath('/insights');
  revalidatePath('/blog');
  if (existing) revalidatePath(`/insights/${existing.slug}`);
  return NextResponse.json({ ok: true });
}
