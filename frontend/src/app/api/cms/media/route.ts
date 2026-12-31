import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/cms/auth';

const ALLOWED_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp', '.svg']);

function getUploadDir() {
  const cwd = process.cwd();
  const dir = cwd.endsWith('/frontend')
    ? path.join(cwd, 'public', 'uploads', 'cms')
    : path.join(cwd, 'frontend', 'public', 'uploads', 'cms');
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const dir = getUploadDir();
  const files = fs
    .readdirSync(dir)
    .filter((f) => ALLOWED_EXT.has(path.extname(f).toLowerCase()))
    .map((f) => ({ filename: f, url: `/uploads/cms/${f}` }))
    .reverse();
  return NextResponse.json({ items: files });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const form = await req.formData();
  const file = form.get('file');
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'No file provided' }, { status: 400 });
  }
  if (file.size > 5 * 1024 * 1024) {
    return NextResponse.json({ error: 'Image must be under 5 MB' }, { status: 400 });
  }

  const ext = path.extname(file.name || '').toLowerCase();
  if (!ALLOWED_EXT.has(ext)) {
    return NextResponse.json({ error: 'Only PNG, JPG, WebP, and SVG images are allowed' }, { status: 400 });
  }

  const safeName = `${Date.now()}-${crypto.randomUUID().slice(0, 6)}${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  fs.writeFileSync(path.join(getUploadDir(), safeName), buffer);

  return NextResponse.json({ url: `/uploads/cms/${safeName}`, filename: safeName }, { status: 201 });
}
