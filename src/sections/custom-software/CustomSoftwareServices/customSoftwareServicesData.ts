import enterpriseImg from '../../../assets/Webkorps/custom-software-development/01-custom-software-development.png';
import webAppsImg from '../../../assets/Webkorps/custom-software-development/02-web-development.png';
import mobileAppsImg from '../../../assets/Webkorps/custom-software-development/03-mobile-app-development.png';
import itStaffImg from '../../../assets/Webkorps/custom-software-development/04-dedicated-development-team.png';
import discoveryImg from '../../../assets/Webkorps/custom-software-development/05-product-development.png';
import customSoftwareImg from '../../../assets/Webkorps/custom-software-development/06-e-commerce-development.png';
import integrationsImg from '../../../assets/Webkorps/custom-software-development/07-ui-ux-design.png';
import cloudDevopsImg from '../../../assets/Webkorps/custom-software-development/08-software-testing-and-quality-assurance.png';

export interface CustomSoftwareServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: any;
  imageAlt: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export const CUSTOM_SOFTWARE_SERVICES: CustomSoftwareServiceItem[] = [
  {
    id: 'custom-software-dev',
    number: '01',
    title: 'Custom Software Development',
    description:
      'Our advanced custom software development service empowers your enterprise by addressing unique business needs with precision. We ensure scalability, security, and innovation, driving efficiency and long-term success.',
    image: enterpriseImg,
    imageAlt: '3D illustration representing custom enterprise software development',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'web-development',
    number: '02',
    title: 'Web Development',
    description:
      'Strengthen your digital presence with our responsive, dynamic web solutions. Our innovative website and web application development services enhance user engagement, optimize sales, and deliver seamless experiences across all devices.',
    image: webAppsImg,
    imageAlt: '3D illustration representing responsive modern web development',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'mobile-app-development',
    number: '03',
    title: 'Mobile App Development',
    description:
      'Expand your business reach through our mobile app development services. Whether your needs involve interactive applications for iOS, Android, or cross-platform solutions, we create user-friendly and high-performing mobile applications.',
    image: mobileAppsImg,
    imageAlt: '3D illustration representing iOS and Android mobile app development',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'dedicated-dev-team',
    number: '04',
    title: 'Dedicated Development Team',
    description:
      'Engage our dedicated development team to seamlessly scale your projects. Our skilled team collaborates effectively with your organization, sharing a unified objective of delivering high-quality outcomes within stipulated timelines.',
    image: itStaffImg,
    imageAlt: '3D illustration representing a dedicated software development team',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'product-development',
    number: '05',
    title: 'Product Development',
    description:
      'Turn your vision into reality with our comprehensive product development services. From ideation to market launch, we deliver end-to-end solutions aligned with market trends and customer expectations, ensuring success and sustainability.',
    image: discoveryImg,
    imageAlt: '3D illustration representing end-to-end digital product development',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'ecommerce-development',
    number: '06',
    title: 'E-Commerce Development',
    description:
      'Augment your online business with our specialized e-commerce development services. We design secure, scalable, and user-friendly e-commerce platforms that enhance the shopping experience and drive revenue growth.',
    image: customSoftwareImg,
    imageAlt: '3D illustration representing e-commerce platform development',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'ui-ux-design',
    number: '07',
    title: 'UI/UX Design',
    description:
      "Enhance user satisfaction with our UI/UX design services. We are committed to developing visually appealing, interactive, and user-centric designs that facilitate seamless interactions and strengthen your brand's digital presence.",
    image: integrationsImg,
    imageAlt: '3D illustration representing UI/UX product design',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'software-testing-qa',
    number: '08',
    title: 'Software Testing and Quality Assurance',
    description:
      'Ensure flawless execution with our comprehensive software testing and quality assurance services. We detect and resolve issues early, optimizing functionality, enhancing reliability, and delivering a seamless, high-performing user experience.',
    image: cloudDevopsImg,
    imageAlt: '3D illustration representing software testing and quality assurance',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
];
