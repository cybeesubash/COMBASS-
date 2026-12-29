/**
 * useSeoMeta
 * Updates document <meta> and <link> tags on client-side route changes.
 * Called from App.tsx inside the route-change useEffect.
 *
 * Pages:
 *  / (homepage)        — full SEO, OG, Twitter tags
 *  /privacy-policy     — minimal index tag
 *  /terms-and-conditions — minimal index tag
 */

interface SeoMetaConfig {
  title: string;
  description: string;
  canonical: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  robots?: string;
}

function setMeta(name: string, content: string, attr: 'name' | 'property' = 'name') {
  let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.content = content;
}

function setCanonical(href: string) {
  let el = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.rel = 'canonical';
    document.head.appendChild(el);
  }
  el.href = href;
}

export function applySeoMeta(config: SeoMetaConfig): void {
  document.title = config.title;

  setMeta('description', config.description);
  setMeta('robots', config.robots ?? 'index, follow');
  setCanonical(config.canonical);

  // Open Graph
  setMeta('og:title', config.ogTitle ?? config.title, 'property');
  setMeta('og:description', config.ogDescription ?? config.description, 'property');
  setMeta('og:url', config.canonical, 'property');
  if (config.ogImage) {
    setMeta('og:image', config.ogImage, 'property');
  }

  // Twitter
  setMeta('twitter:title', config.ogTitle ?? config.title);
  setMeta('twitter:description', config.ogDescription ?? config.description);
}

/** Pre-built configs per route */
const BASE = 'https://combassholiday.com';

export const SEO_ROUTES: Record<string, SeoMetaConfig> = {
  '/': {
    title: 'Combass Holidays | Travel Agency in India – Tours, Visa & Passport Assistance',
    description:
      'Explore domestic and international holiday packages with Combass Holidays. Get customised tours, visa and passport application assistance, flight bookings and hotel reservations. Based in Nagercoil, Tamil Nadu.',
    canonical: `${BASE}/`,
    ogTitle: 'Combass Holidays | Travel Agency in India – Tours, Visa & Passport Assistance',
    ogDescription:
      'Customised domestic and international holiday packages from Nagercoil, Tamil Nadu. Visa assistance, passport guidance, flight bookings, hotel reservations, Kenya safari planning.',
    ogImage: `${BASE}/images/hero-savannah.webp`,
  },
  '/services': {
    title: 'Our Services | Combass Holidays — Packages, Ground Handling, Visa & Support',
    description:
      'Combass Holidays OPC Private Limited offers curated Andaman, Kashmir, and Kenya packages, complete ground handling, eTA/visa & health insurance facilitation, and 24/7 trip support.',
    canonical: `${BASE}/services`,
    ogTitle: 'Our Services | Combass Holidays',
    ogDescription:
      'From dream destinations to doorstep documentation — hotels, transfers, tickets, and travel formalities handled end-to-end.',
    ogImage: `${BASE}/images/svc-transfers.webp`,
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Combass Holidays',
    description:
      'Privacy Policy for Combass Holidays OPC Private Limited, Nagercoil, Kanyakumari District, Tamil Nadu, India.',
    canonical: `${BASE}/privacy-policy`,
    robots: 'noindex, follow',
  },
  '/terms-and-conditions': {
    title: 'Terms & Conditions | Combass Holidays',
    description:
      'Terms and Conditions for Combass Holidays OPC Private Limited, Nagercoil, Kanyakumari District, Tamil Nadu, India.',
    canonical: `${BASE}/terms-and-conditions`,
    robots: 'noindex, follow',
  },
};
