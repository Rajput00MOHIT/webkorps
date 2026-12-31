import fs from 'node:fs';
import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/cms/auth';
import { getApplicationById } from '@/lib/cms/db';

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const app = getApplicationById(id);
  if (!app || !app.resumePath || !fs.existsSync(app.resumePath)) {
    return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
  }
  const data = fs.readFileSync(app.resumePath);
  return new Response(data, {
    headers: {
      'Content-Type': 'application/octet-stream',
      'Content-Disposition': `attachment; filename="${encodeURIComponent(app.resumeName || 'resume.pdf')}"`,
    },
  });
}
