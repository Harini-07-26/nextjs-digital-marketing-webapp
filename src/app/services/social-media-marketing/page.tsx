import { Metadata } from 'next';
import Script from 'next/script';
import SocialMediaMarketingClient from '@/src/components/social-media-marketing/SocialMediaMarketingClient';
import { smmFaqs, smmServices } from '@/src/data/social-media-marketing';

export const metadata: Metadata = {
  title: 'Social Media Marketing Agency in Chennai | GrowthVoice',
  description:
    'Grow your brand with a social media marketing agency in Chennai. Get creative content, social media management, targeted campaigns and quality leads.',
  alternates: {
    canonical: '/services/social-media-marketing'
  },
  openGraph: {
    title: 'Social Media Marketing Agency in Chennai | GrowthVoice',
    description:
      'Grow your brand with a social media marketing agency in Chennai. Get creative content, social media management, targeted campaigns and quality leads.',
    url: 'https://growthvoice.in/services/social-media-marketing',
    type: 'website',
    siteName: 'GrowthVoice'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Social Media Marketing Agency in Chennai | GrowthVoice',
    description:
      'Grow your brand with a social media marketing agency in Chennai. Get creative content, social media management, targeted campaigns and quality leads.'
  }
};

export default function SocialMediaMarketingPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: smmFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Social Media Marketing Agency in Chennai',
    serviceType: 'Social Media Marketing',
    provider: {
      '@type': 'Organization',
      name: 'GrowthVoice',
      url: 'https://growthvoice.in'
    },
    description:
      'GrowthVoice is a social media marketing company in Chennai, helping businesses build brand awareness, engage audiences, promote services, and generate enquiries through creative content, strategic planning, and targeted social media campaigns.',
    areaServed: 'Chennai, India',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Social Media Marketing Services',
      itemListElement: smmServices.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.description
        }
      }))
    }
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://growthvoice.in'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Services',
        item: 'https://growthvoice.in/services'
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Social Media Marketing',
        item: 'https://growthvoice.in/services/social-media-marketing'
      }
    ]
  };

  return (
    <>
      <Script
        id="smm-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Script
        id="smm-service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Script
        id="smm-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <main>
        <SocialMediaMarketingClient />
      </main>
    </>
  );
}
