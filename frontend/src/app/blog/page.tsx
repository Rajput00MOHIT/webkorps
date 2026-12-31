import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/sections/home/Header/Header';
import { Footer } from '@/sections/home/Footer/Footer';
import { BottomNavigation } from '@/components/BottomNavigation';
import { BlogHero } from '@/sections/blog/BlogHero';
import { listBlogs } from '@/lib/cms/db';
import './BlogPage.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Blog | Webkorps',
  description:
    'Engineering guides, product perspectives, AI architecture insights, and company updates from Webkorps.',
  alternates: { canonical: '/blog' },
};

export default function BlogPage() {
  const posts = listBlogs(true)
    .slice(0, 6)
    .map((b) => ({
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

        <section className="wk-blog-page-wrap">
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
            <div className="wk-blog-grid">
              {posts.map((post) => {
                const formattedDate = post.publishedAt
                  ? new Date(post.publishedAt).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })
                  : '';

                return (
                  <Link
                    key={post.id}
                    href={`/insights/${post.slug}`}
                    className="wk-blog-card-item"
                  >
                    <div className="wk-blog-card-media">
                      {post.featuredImageUrl ? (
                        <img
                          src={post.featuredImageUrl}
                          alt={post.featuredImageAlt || post.title}
                        />
                      ) : (
                        <div className="wk-blog-card-cover">
                          <h3 className="wk-blog-card-cover-title">
                            {post.title.split(':')[0]}
                            {post.title.includes(':') ? ':' : ''}
                            {post.title.includes(':') && (
                              <>
                                <br />
                                <span className="wk-blog-card-cover-accent">
                                  {post.title.split(':').slice(1).join(':').trim()}
                                </span>
                              </>
                            )}
                          </h3>
                          {post.shortDescription && (
                            <p className="wk-blog-card-cover-sub">{post.shortDescription}</p>
                          )}
                          <span className="wk-blog-card-cover-bar" aria-hidden="true" />
                        </div>
                      )}
                    </div>

                    <div className="wk-blog-card-body">
                      <span className="wk-blog-card-pill">{post.category}</span>
                      <h2 className="wk-blog-card-heading">{post.title}</h2>
                      <div className="wk-blog-card-meta">
                        {formattedDate ? `${formattedDate} | ${post.category}` : post.category}
                      </div>
                      {post.shortDescription && (
                        <p className="wk-blog-card-excerpt">{post.shortDescription}</p>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>
      </main>
      <Footer />
      <BottomNavigation />
    </div>
  );
}
