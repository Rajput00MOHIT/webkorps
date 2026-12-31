import type { Metadata } from 'next';
import { CareersPage } from '../../views/Careers/CareersPage';
import { listJobs } from '@/lib/cms/db';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Careers | Webkorps - Build Your Future With Purpose',
  description:
    'Explore opportunities, grow your skills, and build impactful solutions with a team that values innovation. Join Webkorps to shape modern digital engineering.',
  alternates: { canonical: '/careers' },
};

export default function Page() {
  const openJobs = listJobs(true).map((j) => ({
    id: j.id,
    slug: j.slug,
    title: j.title,
    department: j.department,
    employmentType: j.employmentType,
    workMode: j.workMode,
    location: j.location,
    experienceRequired: j.experience,
    experienceLabel: j.experience,
    skills: [],
    summary: j.summary,
  }));
  return <CareersPage openJobs={openJobs} />;
}
