import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getAdminSession } from '@/lib/cms/auth';
import { createBlog, listBlogs } from '@/lib/cms/db';

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  return NextResponse.json({ items: listBlogs(false) });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const created = createBlog({
    title: String(body?.title || 'New Blog Post'),
    slug: body?.slug ? String(body.slug) : undefined,
    category: body?.category ? String(body.category) : undefined,
  });
  revalidatePath('/insights');
  revalidatePath('/blog');
  return NextResponse.json({ item: created }, { status: 201 });
}
