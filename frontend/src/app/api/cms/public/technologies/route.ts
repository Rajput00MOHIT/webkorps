import { NextResponse } from 'next/server';
import { listTechnologies } from '@/lib/cms/db';

export async function GET() {
  const items = listTechnologies(true)
    .filter((t) => t.showOnListing)
    .map((t) => ({
      id: t.id,
      name: t.name,
      slug: t.slug,
      category: t.category,
      shortDescription: t.shortDescription,
      logoUrl: t.logoUrl,
    }));
  return NextResponse.json({ items });
}
