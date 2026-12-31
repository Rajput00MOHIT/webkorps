import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/cms/auth';
import { createTechnology, listTechnologies } from '@/lib/cms/db';

export async function GET() {
  const user = await getAdminSession();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  return NextResponse.json({ items: listTechnologies(false) });
}

export async function POST(req: NextRequest) {
  const user = await getAdminSession();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  if (!body?.name || typeof body.name !== 'string') {
    return NextResponse.json({ error: 'Technology name is required' }, { status: 400 });
  }
  const item = createTechnology({
    name: body.name,
    slug: body.slug,
    category: body.category,
    shortDescription: body.shortDescription,
  });
  return NextResponse.json({ item }, { status: 201 });
}
