'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { Header } from '../../sections/home/Header/Header';
import { InsightsHero } from '../../sections/insights/InsightsHero/InsightsHero';
import { FeaturedArticle } from '../../sections/insights/FeaturedArticle/FeaturedArticle';
import { OurInsights } from '../../sections/insights/OurInsights/OurInsights';
import { WomenInLeadership } from '../../sections/insights/WomenInLeadership/WomenInLeadership';
import { InsightsQuote } from '../../sections/insights/InsightsQuote/InsightsQuote';
import { RecentEvent } from '../../sections/insights/RecentEvent/RecentEvent';
import { BrandTrustStrip } from '../../sections/about/BrandTrustStrip/BrandTrustStrip';
import { ClientTestimonials } from '../../sections/about/ClientTestimonials/ClientTestimonials';
import { Footer } from '../../sections/home/Footer/Footer';
import { BottomNavigation } from '../../components/BottomNavigation';
import { updateSEOMetadata } from '../../lib/seo/meta';
import { getOrganizationSchema, getWebSiteSchema } from '../../lib/structured-data/schema';
import './InsightsPage.css';

/**
 * Insights Landing Page Component
 * Source of Truth: Insights.pdf (9-Section Strict Structural Sequence)
 *
 * Section Sequence:
 * 1. Insights Hero — "Thought Leadership & Industry Insights"
 * 2. Featured Article — "A Practical AI Operations Framework"
 * 3. Our Insights — Inclusive Culture, Our Leadership, Infrastructure, CSR
 * 4. Women in Leadership — "Women in Leadership at Webkorps"
 * 5. Quote — "Data is only valuable when it drives decisions insights make that possible."
 * 6. Recent Event — "We are part of CES 2026 Webkorps"
 * 7. Trusted by Fast-Growing Companies (Reused: BrandTrustStrip variant="services")
 * 8. What Our Clients Say About Us (Reused: ClientTestimonials)
 * 9. Existing Closing CTA & Footer (Reused: Footer)
 * + Global Header & BottomNavigation
 */
export const InsightsPage: React.FC<{ publishedBlogs?: any[] }> = ({
  publishedBlogs = [],
}) => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'Thought Leadership & Industry Insights | Webkorps',
      description:
        'Explore industry trends, expert perspectives, and innovative ideas shaping the future of business. Practical frameworks, leadership insights, and technology solutions.',
      canonicalUrl: 'https://www.webkorps.com/insights',
    });
  }, []);

  const orgSchema = JSON.stringify(getOrganizationSchema());
  const websiteSchema = JSON.stringify(getWebSiteSchema());

  return (
    <div className="wk-insights-page-wrapper">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: orgSchema }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: websiteSchema }}
      />

      {/* Accessible skip link */}
      <a href="#insights-main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Global Header */}
      <Header />

      {/* Main Content Area — Strict 9-Section Sequence per Insights.pdf */}
      <main id="insights-main-content" tabIndex={-1} className="wk-insights-page__main">
        {/* Section 1: Insights Hero */}
        <InsightsHero />

        {/* Section 2: Featured Article */}
        <FeaturedArticle />

        {/* Published CMS Articles */}
        {publishedBlogs.length > 0 && (
          <section
            aria-label="Latest Published Articles"
            style={{
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '32px 24px 48px',
            }}
          >
            <div style={{ marginBottom: '24px' }}>
              <span
                style={{
                  display: 'inline-block',
                  padding: '4px 12px',
                  borderRadius: '9999px',
                  background: 'rgba(24, 135, 201, 0.1)',
                  color: '#0369A1',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  marginBottom: '8px',
                }}
              >
                Latest Articles
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-family-heading, "Plus Jakarta Sans", sans-serif)',
                  fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
                  fontWeight: 700,
                  color: '#0F172A',
                  margin: 0,
                }}
              >
                Recent Perspectives &amp; Engineering Guides
              </h2>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))',
                gap: '24px',
              }}
            >
              {publishedBlogs.map((post) => (
                <Link
                  key={post.id}
                  href={`/insights/${post.slug}`}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    background: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '18px',
                    overflow: 'hidden',
                    textDecoration: 'none',
                    color: 'inherit',
                  }}
                >
                  {post.featuredImageUrl && (
                    <img
                      src={post.featuredImageUrl}
                      alt={post.featuredImageAlt || post.title}
                      style={{ width: '100%', height: '190px', objectFit: 'cover', display: 'block' }}
                    />
                  )}
                  <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem' }}>
                      <span
                        style={{
                          padding: '3px 10px',
                          borderRadius: '9999px',
                          background: 'rgba(24, 135, 201, 0.1)',
                          color: '#0369A1',
                          fontWeight: 600,
                        }}
                      >
                        {post.category}
                      </span>
                      <span style={{ color: '#64748B' }}>
                        {post.publishedAt
                          ? new Date(post.publishedAt).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })
                          : ''}
                      </span>
                    </div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-family-heading, "Plus Jakarta Sans", sans-serif)',
                        fontSize: '1.15rem',
                        fontWeight: 700,
                        color: '#0F172A',
                        margin: 0,
                        lineHeight: 1.35,
                      }}
                    >
                      {post.title}
                    </h3>
                    {post.shortDescription && (
                      <p style={{ margin: 0, fontSize: '0.9rem', color: '#475569', lineHeight: 1.6 }}>
                        {post.shortDescription}
                      </p>
                    )}
                    <div
                      style={{
                        marginTop: 'auto',
                        paddingTop: '10px',
                        fontSize: '0.82rem',
                        color: '#1887C9',
                        fontWeight: 600,
                      }}
                    >
                      {post.authorName} · Read Article →
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Section 3: Our Insights */}
        <OurInsights />

        {/* Section 4: Women in Leadership */}
        <WomenInLeadership />

        {/* Section 5: Quote */}
        <InsightsQuote />

        {/* Section 6: Recent Event */}
        <RecentEvent />

        {/* Section 7: Trusted by Fast-Growing Companies (Shared Component) */}
        <BrandTrustStrip variant="services" />

        {/* Section 8: What Our Clients Say About Us (Shared Component) */}
        <ClientTestimonials />
      </main>

      {/* Section 9: Closing CTA, Directory Navigation, Locations & Legal (Shared Component) */}
      <Footer />

      {/* Bottom Mega-Menu Navigation */}
      <BottomNavigation />
    </div>
  );
};

export default InsightsPage;
