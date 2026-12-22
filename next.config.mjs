/** @type {import('next').NextConfig} */
const SHORT_URL_REDIRECTS = [
  // Services shortcuts
  ['/ai-ml', '/services/ai-ml-development'],
  ['/AI-ML', '/services/ai-ml-development'],
  ['/ai-ml-development', '/services/ai-ml-development'],
  ['/ai-ml-solutions', '/services/ai-ml-development'],
  ['/mobile-app', '/services/mobile-app-development'],
  ['/mobile-app-development', '/services/mobile-app-development'],
  ['/web-dev', '/services/web-development'],
  ['/web-development', '/services/web-development'],
  ['/custom-software', '/services/custom-software-development'],
  ['/custom-software-development', '/services/custom-software-development'],
  ['/enterprise-software', '/services/enterprise-software-development'],
  ['/enterprise-software-development', '/services/enterprise-software-development'],
  ['/cloud', '/services/cloud-application-development'],
  ['/cloud-solutions', '/services/cloud-application-development'],
  ['/cloud-application-development', '/services/cloud-application-development'],
  ['/iot', '/services/iot-application-development'],
  ['/iot-solutions', '/services/iot-application-development'],
  ['/iot-application-development', '/services/iot-application-development'],
  ['/it-staff-augmentation', '/services/it-staff-augmentation'],
  ['/staff-augmentation', '/services/it-staff-augmentation'],
  ['/managed-it', '/services/managed-it-services'],
  ['/managed-it-services', '/services/managed-it-services'],
  ['/salesforce', '/services/salesforce-development'],
  ['/salesforce-development', '/services/salesforce-development'],
  ['/ecommerce', '/services/ecommerce-solutions'],
  ['/ecommerce-solutions', '/services/ecommerce-solutions'],
  ['/blockchain', '/services/blockchain-development'],
  ['/blockchain-solutions', '/services/blockchain-development'],
  ['/blockchain-development', '/services/blockchain-development'],

  // Industries shortcuts
  ['/logistics', '/industries/logistics'],
  ['/healthcare', '/industries/healthcare'],
  ['/fintech', '/industries/fintech'],
  ['/real-estate', '/industries/real-estate'],
  ['/retail', '/industries/retail-ecommerce'],
  ['/retail-ecommerce', '/industries/retail-ecommerce'],
  ['/travel', '/industries/travel-hospitality'],
  ['/travel-hospitality', '/industries/travel-hospitality'],
  ['/warehouse', '/industries/warehouse'],
  ['/automotive', '/industries/automotive'],
  ['/banking-finance', '/industries/banking-finance'],
  ['/education', '/industries/education'],
  ['/manufacturing', '/industries/manufacturing'],

  // Top-level aliases
  ['/about', '/about-us'],
  ['/service', '/services'],
  ['/industry', '/industries'],
  ['/technology', '/technologies'],
  ['/case-study', '/case-studies'],
];

const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return SHORT_URL_REDIRECTS.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
