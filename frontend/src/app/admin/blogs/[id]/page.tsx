import React from 'react';
import { notFound, redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/cms/auth';
import { getBlogById } from '@/lib/cms/db';
import { BlogSplitEditor } from './BlogSplitEditor';

export const dynamic = 'force-dynamic';

export default async function AdminBlogEditPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');
  const { id } = await params;
  const blog = getBlogById(id);
  if (!blog) notFound();
  return <BlogSplitEditor initial={blog} />;
}
