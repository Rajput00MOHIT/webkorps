import type { Metadata } from 'next';
import { IndustryDetailView } from '../../../views/IndustryTemplate/IndustryDetailView';
import { travelConfig } from '../../../views/IndustryTemplate/data/travelConfig';

export const metadata: Metadata = {
  title: 'Travel & Hospitality Software Development | Webkorps',
  description:
    'Connect hotel reservations, channel management, guest apps and housekeeping with custom travel and hospitality software from Webkorps.',
  alternates: {
    canonical: '/industries/travel-hospitality',
  },
  openGraph: {
    title: 'Travel & Hospitality Software Development | Webkorps',
    description:
      'Connect hotel reservations, channel management, guest apps and housekeeping with custom travel and hospitality software from Webkorps.',
    url: 'https://www.webkorps.com/industries/travel-hospitality',
    siteName: 'Webkorps',
    type: 'website',
  },
};

export default function Page() {
  return <IndustryDetailView config={travelConfig} />;
}
