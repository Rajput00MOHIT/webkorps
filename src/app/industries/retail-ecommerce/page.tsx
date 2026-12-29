import type { Metadata } from 'next';
import { RetailEcommercePage } from '../../../views/RetailEcommerce';

export const metadata: Metadata = {
  title: 'Retail & E-Commerce Software Development | Webkorps',
  description:
    'Build connected storefronts, retail apps and order management software for online sales, store pickup, inventory and returns.',
  alternates: {
    canonical: '/industries/retail-ecommerce',
  },
  openGraph: {
    title: 'Retail & E-Commerce Software Development | Webkorps',
    description:
      'Build connected storefronts, retail apps and order management software for online sales, store pickup, inventory and returns.',
    url: 'https://www.webkorps.com/industries/retail-ecommerce',
    siteName: 'Webkorps',
    type: 'website',
  },
};

export default function Page() {
  return <RetailEcommercePage />;
}
