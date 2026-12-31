import { NextResponse } from 'next/server';
import { listEvents } from '@/lib/cms/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const items = listEvents(true)
    .filter((e) => e.showInFooter)
    .slice(0, 6)
    .map((e) => ({
      id: e.id,
      name: e.name,
      slug: e.slug,
      startDate: e.startDate,
      location: e.location,
    }));
  return NextResponse.json({ items });
}
