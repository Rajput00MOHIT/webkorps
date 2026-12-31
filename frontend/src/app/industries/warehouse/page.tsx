import type { Metadata } from 'next';
import { IndustryDetailView } from '../../../views/IndustryTemplate/IndustryDetailView';
import { warehouseConfig } from '../../../views/IndustryTemplate/data/warehouseConfig';

export const metadata: Metadata = {
  title: 'Warehouse Management Software Development | Webkorps',
  description:
    'Build a custom WMS with barcode tracking, directed putaway, picking, robotics integration and carrier dispatch for single or multi-site operations.',
  alternates: {
    canonical: '/industries/warehouse',
  },
  openGraph: {
    title: 'Warehouse Management Software Development | Webkorps',
    description:
      'Build a custom WMS with barcode tracking, directed putaway, picking, robotics integration and carrier dispatch for single or multi-site operations.',
    url: 'https://www.webkorps.com/industries/warehouse',
    siteName: 'Webkorps',
    type: 'website',
  },
};

export default function Page() {
  return <IndustryDetailView config={warehouseConfig} />;
}
