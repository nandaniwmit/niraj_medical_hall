import { useEffect } from 'react';
import { ActiveTab } from '../types';

interface SEOHeadProps {
  activeTab: ActiveTab;
}

export default function SEOHead({ activeTab }: SEOHeadProps) {
  useEffect(() => {
    // 1. Dynamic Meta Titles & Descriptions
    let title = 'Niraj Medical Store | Genuine Medicines & Healthcare in Tekari, Bihar';
    let description = 'Your trusted pharmacy in Tekari, Bihar. Niraj Medical Store offers 100% genuine medicines, healthcare monitors, surgical items, baby care, and wellness supplements.';
    let keywords = 'Niraj Medical Store, pharmacy in Tekari, medical shop in Tekari, genuine medicines Bihar, wellness store Khachiya road, health supplements Tekari, baby care products Tekari, first aid supplies, diabetic care, surgical essentials, chemist Tekari Bihar';

    switch (activeTab) {
      case 'home':
        title = 'Niraj Medical Store | Trusted Pharmacy in Tekari, Bihar';
        description = 'Providing 100% genuine medicines, surgical supplies, healthcare products, baby and personal care at affordable rates. Order on WhatsApp or visit us today!';
        break;
      case 'about':
        title = 'About Us | Niraj Medical Store - Our Story & Values';
        description = 'Learn about Niraj Medical Store\'s mission, vision, and core values. Trusted local pharmacy in Tekari, Bihar, serving the community with dedication.';
        break;
      case 'services':
        title = 'Our Services | Prescription, OTC & Medical Equipment';
        description = 'Explore our healthcare services in Tekari. From specialized prescription drugs to diabetic monitoring tools, baby essentials, and surgical supplies.';
        break;
      case 'gallery':
        title = 'Gallery & Store Front | Niraj Medical Store';
        description = 'View high-quality photographs of Niraj Medical Store in Tekari, including our well-stocked medicine shelves, products, and customer moments.';
        break;
      case 'testimonials':
        title = 'Customer Testimonials | What Tekari Says About Us';
        description = 'Read verified reviews and feedback from local residents, teachers, and healthcare practitioners about the reliable services of Niraj Medical Store.';
        break;
      case 'faq':
        title = 'Frequently Asked Questions | Pharmacy Help';
        description = 'Got questions about prescription verification, WhatsApp ordering, temperature control storage, or payments? Find clear answers from our pharmacy team.';
        break;
      case 'contact':
        title = 'Contact Us & Location Map | Niraj Medical Store Tekari';
        description = 'Find Niraj Medical Store on Khachiya Road, Tekari, Bihar. Get driving directions, working hours, phone numbers, and send inquiries instantly.';
        break;
      case 'whatsapp-order':
        title = 'Order Medicines Online via WhatsApp | Niraj Medical Store';
        description = 'Upload your prescription and list of required medicines. Get them processed instantly with our convenient WhatsApp ordering service.';
        break;
    }

    // Set Document Title
    document.title = title;

    // Helper to update or create meta tags
    const updateMetaTag = (name: string, content: string, isProperty = false) => {
      const attributeName = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attributeName}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attributeName, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords);

    // Open Graph Tags for Social SEO
    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:type', 'website', true);
    updateMetaTag('og:url', window.location.href, true);
    updateMetaTag('og:site_name', 'Niraj Medical Store', true);
    updateMetaTag('og:image', 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&auto=format&fit=crop&q=80', true);

    // Twitter Cards SEO
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);
    updateMetaTag('twitter:image', 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&auto=format&fit=crop&q=80');

    // Canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', window.location.origin + (activeTab === 'home' ? '' : `/#${activeTab}`));

    // 2. Structured JSON-LD Schema
    const baseSchema = {
      '@context': 'https://schema.org',
      '@graph': [
        // Pharmacy (Local Business) Schema
        {
          '@type': 'Pharmacy',
          '@id': `${window.location.origin}/#store`,
          'name': 'Niraj Medical Store',
          'description': 'Your Trusted Medical Store for Genuine Medicines & Healthcare Needs in Tekari, Bihar.',
          'url': window.location.origin,
          'telephone': '+91-9955363840', // Sample realistic number based on Bihar locale or formatted custom
          'logo': 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=300&auto=format&fit=crop&q=80',
          'image': 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&auto=format&fit=crop&q=80',
          'priceRange': '₹₹',
          'address': {
            '@type': 'PostalAddress',
            'streetAddress': 'Khachiya Rd, Tekari (Map Code: WRRV+V5G)',
            'addressLocality': 'Tekari',
            'addressRegion': 'Bihar',
            'postalCode': '824236',
            'addressCountry': 'IN'
          },
          'geo': {
            '@type': 'GeoCoordinates',
            'latitude': '24.936739', // Tekari approximate coordinates
            'longitude': '84.836423'
          },
          'openingHoursSpecification': [
            {
              '@type': 'OpeningHoursSpecification',
              'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
              'opens': '08:00',
              'closes': '22:00'
            }
          ],
          'sameAs': [
            'https://maps.google.com/?q=WRRV+V5G+Khachiya+Rd+Tekari+Bihar+824236'
          ]
        },
        // Breadcrumb List Schema
        {
          '@type': 'BreadcrumbList',
          '@id': `${window.location.origin}/#breadcrumbs`,
          'itemListElement': [
            {
              '@type': 'ListItem',
              'position': 1,
              'name': 'Home',
              'item': window.location.origin
            },
            {
              '@type': 'ListItem',
              'position': 2,
              'name': activeTab.toUpperCase(),
              'item': `${window.location.origin}/#${activeTab}`
            }
          ]
        }
      ]
    };

    // FAQ Schema addition if active
    if (activeTab === 'faq' || activeTab === 'home') {
      const faqSchema = {
        '@type': 'FAQPage',
        '@id': `${window.location.origin}/#faq`,
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Are all the medicines sold at Niraj Medical Store genuine?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Yes, absolutely. We source all our medications directly from authorized distributors and verified manufacturing representatives. We maintain stringent storage and quality checks for every single batch.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Can I order prescription medicines via WhatsApp?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Yes, you can upload a photo of your valid doctor prescription through our WhatsApp order form or directly send it to our WhatsApp number. Our team will verify it and package your medicines.'
            }
          }
        ]
      };
      baseSchema['@graph'].push(faqSchema as any);
    }

    // Inject JSON-LD Script tag
    let scriptTag = document.getElementById('niraj-jsonld');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'niraj-jsonld';
      scriptTag.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(baseSchema);

    return () => {
      // Clean up if needed
    };
  }, [activeTab]);

  return null; // Side effect component
}
