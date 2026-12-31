import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/sections/home/Header/Header';
import { Footer } from '@/sections/home/Footer/Footer';
import { BottomNavigation } from '@/components/BottomNavigation';
import { BlogHero } from '@/sections/blog/BlogHero';
import { listBlogs } from '@/lib/cms/db';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Blog | Webkorps',
  description:
    'Engineering guides, product perspectives, AI architecture insights, and company updates from Webkorps.',
  alternates: { canonical: '/blog' },
};

export default function BlogPage() {
  const posts = listBlogs(true).map((b) => ({
    ...b,
    shortDescription: b.excerpt,
    featuredImageUrl: b.featuredImage,
    featuredImageAlt: b.title,
    authorName: b.author,
  }));

  return (
    <div style={{ minHeight: '100vh', background: '#FFFFFF' }}>
      <Header />
      <main id="blog-main-content" tabIndex={-1}>
        <BlogHero />

        <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '48px 24px 96px' }}>
          {posts.length === 0 ? (
            <div
              style={{
                padding: '48px 24px',
                borderRadius: '20px',
                border: '1px solid #E2E8F0',
                background: '#F8FAFC',
                textAlign: 'center',
              }}
            >
              <h2 style={{ margin: '0 0 10px', fontSize: '1.3rem', color: '#0F172A' }}>
                New Articles Coming Soon
              </h2>
              <p style={{ margin: '0 0 20px', color: '#64748B' }}>
                Explore our featured thought leadership and industry insights while new blog posts
                are being published.
              </p>
              <Link
                href="/insights"
                style={{
                  display: 'inline-block',
                  padding: '10px 20px',
                  borderRadius: '9999px',
                  background: '#1887C9',
                  color: '#FFFFFF',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                Explore Insights →
              </Link>
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                gap: '24px',
              }}
            >
              {posts.map((post) => (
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
                      style={{ width: '100%', height: '200px', objectFit: 'cover', display: 'block' }}
                    />
                  )}
                  <div
                    style={{
                      padding: '22px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                      flex: 1,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: '0.78rem',
                      }}
                    >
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
                    <h2
                      style={{
                        fontFamily: 'var(--font-family-heading, "Plus Jakarta Sans", sans-serif)',
                        fontSize: '1.2rem',
                        fontWeight: 700,
                        color: '#0F172A',
                        margin: 0,
                        lineHeight: 1.35,
                      }}
                    >
                      {post.title}
                    </h2>
                    {post.shortDescription && (
                      <p style={{ margin: 0, fontSize: '0.92rem', color: '#475569', lineHeight: 1.6 }}>
                        {post.shortDescription}
                      </p>
                    )}
                    <div
                      style={{
                        marginTop: 'auto',
                        paddingTop: '12px',
                        fontSize: '0.84rem',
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
          )}
        </section>
      </main>
      <Footer />
      <BottomNavigation />
    </div>
  );
}
