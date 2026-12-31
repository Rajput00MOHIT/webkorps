import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/sections/home/Header/Header';
import { Footer } from '@/sections/home/Footer/Footer';
import { BottomNavigation } from '@/components/BottomNavigation';
import { BlogArticleView } from '@/components/cms/BlogArticleView';
import { getBlogBySlug } from '@/lib/cms/db';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug, true);
  if (!blog) return { title: 'Article Not Found | Webkorps' };
  return {
    title: blog.seoTitle || `${blog.title} | Webkorps Insights`,
    description: blog.seoDescription || blog.excerpt,
    alternates: { canonical: `/insights/${blog.slug}` },
  };
}

export default async function PublicBlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug, true);
  if (!blog) notFound();

  return (
    <div style={{ minHeight: '100vh', background: '#FFFFFF' }}>
      <Header />
      <main style={{ paddingTop: '88px' }}>
        <BlogArticleView blog={blog} />
      </main>
      <Footer />
      <BottomNavigation />
    </div>
  );
}
