import { NextResponse } from 'next/server';
import { getConfiguredAdminCreds, SESSION_COOKIE_NAME, signSessionToken } from '@/lib/cms/auth';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const email = String(body?.email || '').toLowerCase().trim();
  const password = String(body?.password || '');
  const expected = getConfiguredAdminCreds();

  if (email !== expected.email || password !== expected.password) {
    return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
  }

  const token = signSessionToken(email);
  const res = NextResponse.json({ ok: true, email });
  res.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
