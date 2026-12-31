import type { Metadata } from 'next';
import { InsightsPage } from '../../views/Insights/InsightsPage';
import { listBlogs } from '@/lib/cms/db';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Thought Leadership & Industry Insights | Webkorps',
  description:
    'Explore industry trends, expert perspectives, and innovative ideas shaping the future of business. Practical frameworks, leadership insights, and technology solutions.',
  alternates: { canonical: '/insights' },
};

export default function Page() {
  const publishedBlogs = listBlogs(true).map((b) => ({
    ...b,
    shortDescription: b.excerpt,
    featuredImageUrl: b.featuredImage,
    authorName: b.author,
  }));
  return <InsightsPage publishedBlogs={publishedBlogs} />;
}
