import React from 'react';
import type { Metadata } from 'next';
import { Header } from '@/sections/home/Header/Header';
import { Footer } from '@/sections/home/Footer/Footer';
import { BottomNavigation } from '@/components/BottomNavigation';
import { EventPageView } from '@/components/cms/EventPageView';
import { getFeaturedEvent, listEvents } from '@/lib/cms/db';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Events | Webkorps — Global Conferences, Exhibitions & Summits',
  description:
    'Discover upcoming and past global technology events, trade shows, and conferences where Webkorps showcases AI, cloud, IoT, and enterprise software solutions.',
  alternates: { canonical: '/events' },
};

export default function PublicEventsLandingPage() {
  const featured = getFeaturedEvent();
  const allPublished = listEvents(true).filter((e) => e.showOnLanding);

  return (
    <div style={{ minHeight: '100vh', background: '#FFFFFF' }}>
      <Header />
      <main id="events-main">
        {featured ? (
          <EventPageView event={featured} allEvents={allPublished} />
        ) : (
          <section style={{ maxWidth: '720px', margin: '0 auto', padding: '120px 24px', textAlign: 'center' }}>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '12px' }}>Webkorps Events</h1>
            <p style={{ color: '#64748B', fontSize: '1.05rem' }}>
              Upcoming conferences, exhibitions, and leadership summits will appear here soon.
            </p>
          </section>
        )}
      </main>
      <Footer />
      <BottomNavigation />
    </div>
  );
}
