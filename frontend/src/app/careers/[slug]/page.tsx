import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/sections/home/Header/Header';
import { Footer } from '@/sections/home/Footer/Footer';
import { BottomNavigation } from '@/components/BottomNavigation';
import { JobDetailView } from '@/components/cms/JobDetailView';
import { getJobBySlug } from '@/lib/cms/db';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobBySlug(slug, true);
  if (!job) return { title: 'Position Not Found | Careers at Webkorps' };
  return {
    title: `${job.title} | Careers at Webkorps`,
    description: job.summary,
    alternates: { canonical: `/careers/${job.slug}` },
  };
}

export default async function PublicJobDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = getJobBySlug(slug, true);
  if (!job) notFound();

  return (
    <div style={{ minHeight: '100vh', background: '#FFFFFF' }}>
      <Header />
      <main style={{ paddingTop: '88px' }}>
        <JobDetailView job={job} />
      </main>
      <Footer />
      <BottomNavigation />
    </div>
  );
}
