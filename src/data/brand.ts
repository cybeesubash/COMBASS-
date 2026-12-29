export const BRAND = {
  name: 'COMBASS HOLIDAYS',
  legalName: 'COMBASS HOLIDAYS OPC PRIVATE LIMITED',
  tagline: 'TRAVEL • EXPLORE • MAKE MEMORIES',
  secondaryTagline: 'Discover More. Travel Better.',
  reportCredit:
    'An exclusive destination research report by Combass Holidays OPC Private Limited.',
  gstin: '33AAOCC1123D1Z9',
  addressLines: [
    '78/10, 1st Floor, above Apollo Dental,',
    'Derik Junction, Aasaripallam Road,',
    'Nagercoil – 629001, Tamil Nadu, India.',
  ],
  addressSingleLine:
    '78/10, 1st Floor, above Apollo Dental, Derik Junction, Aasaripallam Road, Nagercoil – 629001, Tamil Nadu, India.',
  emails: ['combassholiday@gmail.com', 'hello@combassholiday.com'] as const,
  primaryEmail: 'hello@combassholiday.com',
  phones: [
    { display: '7418 97 7418', tel: '+917418977418', role: 'Travel Desk' },
    { display: '7397 42 7397', tel: '+917397427397', role: 'Reservations' },
    {
      display: '7845 36 7845',
      tel: '+917845367845',
      role: 'Kenya Safari Specialist',
    },
  ] as const,
  kenyaSpecialist: {
    label: 'Kenya Safari Specialist',
    display: '7845 36 7845',
    tel: '+917845367845',
    whatsappNumber: '917845367845',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const safeText = message.slice(0, 1500);
  return `https://wa.me/${BRAND.kenyaSpecialist.whatsappNumber}?text=${encodeURIComponent(safeText)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  const safeSubject = subject.slice(0, 180);
  const safeBody = body.slice(0, 1800);
  return `mailto:${BRAND.primaryEmail}?subject=${encodeURIComponent(safeSubject)}&body=${encodeURIComponent(safeBody)}`;
}

// Social & directory profiles — used in SameAs structured data
export const SOCIAL_PROFILES = {
  instagram: 'https://www.instagram.com/combassholidays/',
  facebook: 'https://www.facebook.com/combassholidays/',
  whatsapp: `https://wa.me/917845367845`,
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Packages', href: '#packages' },
  { label: 'Safari', href: '#comparison' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Stories', href: '#stories' },
  { label: 'Contact', href: '#contact' },
] as const;
