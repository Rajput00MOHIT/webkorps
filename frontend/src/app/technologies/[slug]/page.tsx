import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { getTechnologyBySlug } from '@/lib/cms/db';
import { Header } from '@/sections/home/Header/Header';
import { Footer } from '@/sections/home/Footer/Footer';
import { BottomNavigation } from '@/components/BottomNavigation';
import { TechnologyPageView } from '@/components/cms/TechnologyPageView';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resolved = getTechnologyBySlug(slug, true);
  if (!resolved) {
    return { title: 'Technology Not Found | Webkorps' };
  }
  const { tech } = resolved;
  const title = tech.seoTitle || `${tech.name} Development Company | Webkorps`;
  const description = tech.seoDescription || tech.shortDescription;
  const canonical = tech.canonicalUrl || `/technologies/${tech.slug}`;
  return {
    title,
    description,
    robots: tech.noIndex ? { index: false, follow: false } : undefined,
    alternates: { canonical },
    openGraph: {
      title: tech.ogTitle || title,
      description: tech.ogDescription || description,
      url: `https://www.webkorps.com/technologies/${tech.slug}`,
      images: tech.ogImage || tech.logoUrl ? [{ url: tech.ogImage || tech.logoUrl }] : undefined,
      type: 'website',
    },
  };
}

export default async function TechnologyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resolved = getTechnologyBySlug(slug, true);
  if (!resolved) {
    notFound();
  }
  if (resolved.redirectedFrom) {
    permanentRedirect(`/technologies/${resolved.tech.slug}`);
  }

  const { tech } = resolved;
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.webkorps.com/' },
      { '@type': 'ListItem', position: 2, name: 'Technologies', item: 'https://www.webkorps.com/technologies' },
      { '@type': 'ListItem', position: 3, name: tech.name, item: `https://www.webkorps.com/technologies/${tech.slug}` },
    ],
  };
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${tech.name} Development Services`,
    description: tech.shortDescription,
    provider: {
      '@type': 'Organization',
      name: 'Webkorps',
      url: 'https://www.webkorps.com',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Header />
      <main>
        <TechnologyPageView tech={tech} />
      </main>
      <Footer />
      <BottomNavigation />
    </>
  );
}
