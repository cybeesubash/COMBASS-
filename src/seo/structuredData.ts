import { BRAND } from '../data/brand';
import { SAFARI_FAQS } from '../data/faqs';

/**
 * Production-ready JSON-LD structured data for Combass Holidays.
 *
 * Implements:
 *  - Organization + TravelAgency (LocalBusiness)
 *  - WebSite with SearchAction (Sitelinks search box eligible)
 *  - WebPage (homepage)
 *  - BreadcrumbList
 *  - Service nodes (key services)
 *  - FAQPage (AEO-optimised, eligible for FAQ rich results)
 *
 * Mounted via textContent (not innerHTML) in App.tsx – XSS-safe.
 * Validate at: https://search.google.com/test/rich-results
 *              https://validator.schema.org/
 */
export function buildStructuredData(): Record<string, unknown> {
  const configuredOrigin =
    typeof import.meta.env.VITE_SITE_URL === 'string' &&
    import.meta.env.VITE_SITE_URL.startsWith('https://')
      ? import.meta.env.VITE_SITE_URL.replace(/\/$/, '')
      : 'https://combassholiday.com';

  const siteUrl = configuredOrigin;

  // ── 1. Organization + TravelAgency (also LocalBusiness) ──────────────────
  const organization: Record<string, unknown> = {
    '@type': ['Organization', 'TravelAgency', 'LocalBusiness'],
    '@id': `${siteUrl}/#organization`,
    name: BRAND.legalName,
    alternateName: [BRAND.name, 'Combass Holidays'],
    description:
      'Combass Holidays OPC Private Limited is a travel agency based in Nagercoil, Kanyakumari District, Tamil Nadu, India. We offer domestic and international holiday packages, Kenya safari planning, visa application assistance, passport application guidance, flight booking assistance, hotel reservations, airport transfers, honeymoon packages, and customised tours for individuals, couples, and families across India.',
    url: siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${siteUrl}/images/combass-emblem-light.png`,
      width: 512,
      height: 512,
    },
    image: `${siteUrl}/images/hero-savannah.webp`,
    email: BRAND.primaryEmail,
    telephone: BRAND.phones[0].tel,
    contactPoint: BRAND.phones.map((p) => ({
      '@type': 'ContactPoint',
      telephone: p.tel,
      contactType: p.role,
      areaServed: 'IN',
      availableLanguage: ['English', 'Tamil'],
    })),
    address: {
      '@type': 'PostalAddress',
      streetAddress: '78/10, 1st Floor, above Apollo Dental, Derik Junction, Aasaripallam Road',
      addressLocality: 'Nagercoil',
      addressRegion: 'Tamil Nadu',
      postalCode: '629001',
      addressCountry: 'IN',
    },
    // Approximate geo-coordinates for Nagercoil town centre
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '8.1833',
      longitude: '77.4167',
    },
    hasMap: 'https://maps.google.com/?q=Nagercoil,Tamil+Nadu,India',
    areaServed: [
      { '@type': 'City', name: 'Nagercoil' },
      { '@type': 'City', name: 'Kanyakumari' },
      { '@type': 'City', name: 'Marthandam' },
      { '@type': 'City', name: 'Thuckalay' },
      { '@type': 'City', name: 'Kuzhithurai' },
      { '@type': 'City', name: 'Tirunelveli' },
      { '@type': 'State', name: 'Tamil Nadu' },
      { '@type': 'Country', name: 'India' },
    ],
    knowsAbout: [
      'Domestic Tour Packages India',
      'International Tour Packages from India',
      'Kenya Safari Packages',
      'Andaman Islands Tour Packages',
      'Kashmir Tour Packages',
      'Visa Application Assistance India',
      'Passport Application Assistance India',
      'Flight Booking Assistance',
      'Hotel Reservations India',
      'Honeymoon Packages India',
      'Family Holiday Packages India',
      'Customised Holiday Packages',
      'Travel Agency Nagercoil',
      'Tour Operators Kanyakumari',
    ],
    sameAs: [
      'https://www.instagram.com/combassholidays/',
      'https://www.facebook.com/combassholidays/',
    ],
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, Bank Transfer, UPI',
  };

  // ── 2. WebSite with sitelinks SearchAction ────────────────────────────────
  const website: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: siteUrl,
    name: 'Combass Holidays',
    description: 'Travel Agency in India – Tours, Visa & Passport Assistance',
    publisher: { '@id': `${siteUrl}/#organization` },
    inLanguage: 'en-IN',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteUrl}/?s={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };

  // ── 3. WebPage (homepage) ─────────────────────────────────────────────────
  const webpage: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': `${siteUrl}/#webpage`,
    url: `${siteUrl}/`,
    name: 'Combass Holidays | Travel Agency in India – Tours, Visa & Passport Assistance',
    description:
      'Explore domestic and international holiday packages with Combass Holidays. Get customised tours, visa and passport application assistance, flight bookings and hotel reservations. Based in Nagercoil, Tamil Nadu.',
    isPartOf: { '@id': `${siteUrl}/#website` },
    about: { '@id': `${siteUrl}/#organization` },
    inLanguage: 'en-IN',
    breadcrumb: { '@id': `${siteUrl}/#breadcrumb` },
  };

  // ── 4. BreadcrumbList ─────────────────────────────────────────────────────
  const breadcrumb: Record<string, unknown> = {
    '@type': 'BreadcrumbList',
    '@id': `${siteUrl}/#breadcrumb`,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${siteUrl}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Tour Packages',
        item: `${siteUrl}/#packages`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Kenya Safari',
        item: `${siteUrl}/#comparison`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: 'Contact',
        item: `${siteUrl}/#contact`,
      },
    ],
  };

  // ── 5. Service nodes ──────────────────────────────────────────────────────
  const services: Record<string, unknown>[] = [
    {
      '@type': 'Service',
      name: 'International Tour Packages',
      description:
        'Customised international holiday packages from India covering Kenya, Dubai, Singapore, Malaysia, Thailand, Maldives, Bali, Switzerland, Europe, and more.',
      provider: { '@id': `${siteUrl}/#organization` },
      serviceType: 'Tour Package',
      areaServed: { '@type': 'Country', name: 'India' },
      url: `${siteUrl}/#packages`,
    },
    {
      '@type': 'Service',
      name: 'Domestic Tour Packages',
      description:
        'Verified domestic holiday packages for Andaman Islands (Port Blair, Havelock, Neil Island) and Kashmir Valley, with customised itineraries.',
      provider: { '@id': `${siteUrl}/#organization` },
      serviceType: 'Tour Package',
      areaServed: { '@type': 'Country', name: 'India' },
      url: `${siteUrl}/#packages`,
    },
    {
      '@type': 'Service',
      name: 'Visa Application Assistance',
      description:
        'Tourist visa guidance, document checklist support, appointment scheduling guidance, and eVisa assistance for Indian travellers. Visa approvals are decided by the relevant government authority.',
      provider: { '@id': `${siteUrl}/#organization` },
      serviceType: 'Visa Assistance',
      areaServed: { '@type': 'Country', name: 'India' },
    },
    {
      '@type': 'Service',
      name: 'Passport Application Assistance',
      description:
        'Fresh passport application guidance, renewal and reissue assistance, document checklists, and Passport Seva Kendra appointment support. Applications are filed through the official Passport Seva portal.',
      provider: { '@id': `${siteUrl}/#organization` },
      serviceType: 'Passport Assistance',
      areaServed: { '@type': 'Country', name: 'India' },
    },
    {
      '@type': 'Service',
      name: 'Kenya Safari Planning',
      description:
        'Dedicated Kenya Safari Specialist for Masai Mara, Amboseli, Lake Nakuru, and Great Migration planning. Custom 4N–8N safari proposals with lodge recommendations.',
      provider: { '@id': `${siteUrl}/#organization` },
      serviceType: 'Safari Tour',
      areaServed: { '@type': 'Country', name: 'Kenya' },
      url: `${siteUrl}/#comparison`,
    },
    {
      '@type': 'Service',
      name: 'Flight Booking Assistance',
      description:
        'Domestic and international flight booking assistance and routing coordination from Chennai, Mumbai, Delhi, Trivandrum, and other Indian cities.',
      provider: { '@id': `${siteUrl}/#organization` },
      serviceType: 'Flight Booking',
      areaServed: { '@type': 'Country', name: 'India' },
    },
    {
      '@type': 'Service',
      name: 'Hotel and Resort Reservations',
      description:
        'Curated hotel and resort reservations across Budget, 3-star Comfort, Premium, and Luxury tiers for domestic and international destinations.',
      provider: { '@id': `${siteUrl}/#organization` },
      serviceType: 'Hotel Reservation',
      areaServed: { '@type': 'Country', name: 'India' },
    },
    {
      '@type': 'Service',
      name: 'Honeymoon and Family Holiday Packages',
      description:
        'End-to-end customised honeymoon and family holiday packages for Andaman Islands, Kashmir, Dubai, Maldives, Bali, and international destinations.',
      provider: { '@id': `${siteUrl}/#organization` },
      serviceType: 'Holiday Package',
      areaServed: { '@type': 'Country', name: 'India' },
      url: `${siteUrl}/#packages`,
    },
  ];

  // ── 6. FAQPage ────────────────────────────────────────────────────────────
  const faqPage: Record<string, unknown> = {
    '@type': 'FAQPage',
    '@id': `${siteUrl}/#faqpage`,
    url: `${siteUrl}/#faq`,
    name: 'Frequently Asked Questions – Combass Holidays',
    isPartOf: { '@id': `${siteUrl}/#website` },
    mainEntity: SAFARI_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  // ── Assemble @graph ───────────────────────────────────────────────────────
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      website,
      webpage,
      breadcrumb,
      faqPage,
      ...services,
    ],
  };
}
