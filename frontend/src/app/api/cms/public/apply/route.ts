import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { createApplication, getJobById } from '@/lib/cms/db';

const ALLOWED_RESUME = new Set(['.pdf', '.doc', '.docx']);

export async function POST(req: Request) {
  const form = await req.formData();
  const jobId = String(form.get('jobId') || '');
  const name = String(form.get('name') || '').trim();
  const email = String(form.get('email') || '').trim();
  const phone = String(form.get('phone') || '').trim();
  const experience = String(form.get('experience') || '').trim();
  const linkedinUrl = String(form.get('linkedinUrl') || '').trim();
  const coverNote = String(form.get('coverNote') || '').trim();

  if (!jobId || !name || !email) {
    return NextResponse.json({ error: 'Name, email, and job selection are required' }, { status: 400 });
  }

  const job = getJobById(jobId);
  if (!job || job.status !== 'OPEN') {
    return NextResponse.json({ error: 'This position is no longer accepting applications' }, { status: 404 });
  }

  let resumeName = '';
  let resumePath = '';
  const file = form.get('resume');
  if (file instanceof File && file.size > 0) {
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: 'Resume must be under 5 MB' }, { status: 400 });
    }
    const ext = path.extname(file.name || '').toLowerCase();
    if (!ALLOWED_RESUME.has(ext)) {
      return NextResponse.json({ error: 'Only PDF, DOC, and DOCX resumes are accepted' }, { status: 400 });
    }
    const cwd = process.cwd();
    const localResumeDir = cwd.endsWith('/frontend')
      ? path.join(cwd, 'data', 'resumes')
      : path.join(cwd, 'frontend', 'data', 'resumes');
    let resumeDir = path.join(os.tmpdir(), 'webkorps-cms-resumes');
    if (!process.env.VERCEL && !process.env.AWS_LAMBDA_FUNCTION_NAME) {
      try {
        fs.mkdirSync(localResumeDir, { recursive: true });
        fs.accessSync(localResumeDir, fs.constants.W_OK);
        resumeDir = localResumeDir;
      } catch {
        // Fall back to OS temp directory if read-only
      }
    }
    fs.mkdirSync(resumeDir, { recursive: true });
    const safeFile = `${Date.now()}-${crypto.randomUUID().slice(0, 6)}${ext}`;
    resumePath = path.join(resumeDir, safeFile);
    resumeName = file.name;
    fs.writeFileSync(resumePath, Buffer.from(await file.arrayBuffer()));
  }

  const app = createApplication({
    jobId: job.id,
    jobTitle: job.title,
    name,
    email,
    phone,
    experience,
    linkedinUrl,
    coverNote,
    resumeName,
    resumePath,
  });

  return NextResponse.json({ ok: true, id: app.id }, { status: 201 });
}
