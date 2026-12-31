import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCaseStudyBySlug, getAllCaseStudySlugs } from '../../../data/caseStudies';
import { CaseStudyDetailPage } from '../../../views/CaseStudyDetail/CaseStudyDetailPage';
import { getCaseStudyBySlug as getCmsCaseStudyBySlug } from '@/lib/cms/db';
import { Header } from '../../../sections/home/Header/Header';
import { Footer } from '../../../sections/home/Footer/Footer';
import { BottomNavigation } from '../../../components/BottomNavigation';
import { CaseStudyView } from '@/components/cms/CaseStudyView';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const cmsStudy = getCmsCaseStudyBySlug(slug, true);
  if (cmsStudy) {
    return {
      title: cmsStudy.seoTitle || `${cmsStudy.title} | Webkorps`,
      description: cmsStudy.seoDescription || cmsStudy.summary,
      alternates: { canonical: `/case-studies/${cmsStudy.slug}` },
    };
  }
  const data = getCaseStudyBySlug(slug);
  if (!data) return { title: 'Case Study Not Found | Webkorps' };
  return {
    title: data.seo.metaTitle,
    description: data.seo.metaDescription,
    alternates: { canonical: data.seo.canonicalUrl },
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const cmsStudy = getCmsCaseStudyBySlug(slug, true);
  if (cmsStudy) {
    return (
      <div style={{ minHeight: '100vh', background: '#FFFFFF' }}>
        <Header />
        <main style={{ paddingTop: '88px' }}>
          <CaseStudyView study={cmsStudy} />
        </main>
        <Footer />
        <BottomNavigation />
      </div>
    );
  }

  const data = getCaseStudyBySlug(slug);
  if (!data) notFound();
  return <CaseStudyDetailPage data={data} />;
}
