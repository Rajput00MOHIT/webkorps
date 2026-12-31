import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/sections/home/Header/Header';
import { Footer } from '@/sections/home/Footer/Footer';
import { BottomNavigation } from '@/components/BottomNavigation';
import { EventPageView } from '@/components/cms/EventPageView';
import { getEventBySlug, listEvents } from '@/lib/cms/db';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug, true);
  if (!event) return { title: 'Event Not Found | Webkorps' };
  const title = event.seoTitle || `Webkorps at ${event.name} | Events`;
  const description = event.seoDescription || event.shortDescription || event.subtitle;
  const ogImg = event.ogImage || event.heroImage || undefined;
  return {
    title,
    description,
    alternates: { canonical: event.canonicalUrl || `/events/${event.slug}` },
    openGraph: {
      title: event.socialTitle || title,
      description: event.socialDescription || description,
      images: ogImg ? [{ url: ogImg }] : undefined,
    },
  };
}

export default async function PublicEventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = getEventBySlug(slug, true);
  if (!event) notFound();
  const allPublished = listEvents(true).filter((e) => e.showOnLanding);

  return (
    <div style={{ minHeight: '100vh', background: '#FFFFFF' }}>
      <Header />
      <main id="event-detail-main">
        <EventPageView event={event} allEvents={allPublished} />
      </main>
      <Footer />
      <BottomNavigation />
    </div>
  );
}
