import type { Metadata } from 'next';
import { CaseStudiesPage } from '../../views/CaseStudies/CaseStudiesPage';
import { listCaseStudies } from '@/lib/cms/db';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Case Studies of Digital Products That Solve Real Business Problems | Webkorps',
  description:
    'Explore case studies of digital products that solve real business problems across Healthcare, Retail, Fintech, Supply Chain, and Enterprise systems.',
  alternates: { canonical: '/case-studies' },
};

export default function Page() {
  const cmsStudies = listCaseStudies(true).map((c) => ({
    ...c,
    heroImage: c.thumbnail,
  }));
  return <CaseStudiesPage cmsCaseStudies={cmsStudies} />;
}
