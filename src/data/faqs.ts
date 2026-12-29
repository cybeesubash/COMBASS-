export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * AEO/GEO/GIO optimised FAQ set.
 * Questions mirror natural-language voice and AI search queries.
 * Answers are concise, factual and directly sourced from verified brand data.
 */
export const SAFARI_FAQS: readonly FaqItem[] = [
  {
    question: 'What services does Combass Holidays offer?',
    answer:
      'Combass Holidays offers domestic and international holiday packages, customised tour planning, Kenya safari bookings, visa application assistance, passport application guidance, international and domestic flight booking assistance, hotel and resort reservations, airport transfers, private vehicle sightseeing, and honeymoon and family holiday packages. All services are coordinated directly from our Nagercoil office.',
  },
  {
    question: 'Where is Combass Holidays located?',
    answer:
      'Combass Holidays OPC Private Limited is located at 78/10, 1st Floor, above Apollo Dental, Derik Junction, Aasaripallam Road, Nagercoil – 629001, Kanyakumari District, Tamil Nadu, India. Our GSTIN is 33AAOCC1123D1Z9.',
  },
  {
    question: 'How can I book domestic tour packages in India?',
    answer:
      'To book a domestic holiday package, contact our travel desk on 7418 97 7418 or 7397 42 7397, or email hello@combassholiday.com. We offer verified packages for the Andaman Islands (Port Blair, Havelock, Neil Island) and Kashmir Valley, with customised itineraries available on request for other domestic destinations.',
  },
  {
    question: 'Does Combass Holidays offer international holiday packages?',
    answer:
      'Yes. Combass Holidays offers international holiday packages and safari planning for Kenya (Masai Mara, Amboseli, Lake Nakuru), and can assist with enquiries for destinations including Dubai, Singapore, Malaysia, Thailand, Maldives, Bali, Switzerland, and Europe. Contact our team to confirm current availability and get a custom quotation.',
  },
  {
    question: 'Can I get visa application assistance from Combass Holidays?',
    answer:
      'Yes. Combass Holidays provides visa application assistance including document checklist guidance, application process support, appointment scheduling guidance, and destination-specific requirements. Please note that visa approval decisions are made solely by the relevant government or embassy authority. We do not guarantee visa approvals or claim official government affiliation.',
  },
  {
    question: 'Does Combass Holidays help with passport applications?',
    answer:
      'Yes. Combass Holidays provides passport application assistance including guidance for fresh passport applications and renewal or reissue, document checklists, and appointment assistance for Passport Seva Kendra appointments. Applications are submitted directly by travellers through the official Indian Passport Seva portal at passportindia.gov.in. Approval is at the discretion of the Passport Authority of India.',
  },
  {
    question: 'Can I book flight tickets through Combass Holidays?',
    answer:
      'Yes. Combass Holidays provides flight booking assistance for both domestic and international routes, including routing coordination from Chennai, Mumbai, Delhi, and Trivandrum. Contact our travel desk on 7418 97 7418 or email hello@combassholiday.com for confirmed fare quotes.',
  },
  {
    question: 'Does Combass Holidays provide hotel reservations?',
    answer:
      'Yes. Combass Holidays arranges hotel and resort reservations across Budget, Comfort 3-star, Premium, and Luxury tiers for domestic destinations including Andaman Islands and Kashmir, as well as East Africa and other international destinations. All reservations are confirmed in writing through our travel team.',
  },
  {
    question: 'Can I request a customised honeymoon package?',
    answer:
      'Yes. Combass Holidays designs customised honeymoon packages tailored to your preferred destination, travel dates, accommodation category, and budget. Popular honeymoon destinations include Andaman Islands, Kashmir, Dubai, Bali, Maldives, and Kenya. Contact our travel desk to plan your itinerary.',
  },
  {
    question: 'How do I contact Combass Holidays?',
    answer:
      'Visit our office at 78/10, 1st Floor, above Apollo Dental, Derik Junction, Aasaripallam Road, Nagercoil – 629001, Tamil Nadu. Call 7418 97 7418 (Travel Desk), 7397 42 7397 (Reservations), or 7845 36 7845 (Kenya Safari Specialist). Email us at hello@combassholiday.com or combassholiday@gmail.com. You can also reach us on WhatsApp.',
  },
  {
    question: 'What destinations do you currently serve?',
    answer:
      'Combass Holidays currently offers verified packages for Andaman Islands (Port Blair, Havelock, Neil Island) and Kashmir Valley. For Kenya, Tanzania, Dubai, Singapore, Malaysia, Thailand, Maldives, Switzerland, Bali, Europe, and other international destinations, we provide custom safari planning and holiday proposals on request. Contact our team to confirm current availability.',
  },
  {
    question: 'Can I customize my travel package?',
    answer:
      'Yes — itineraries, travel dates, accommodation categories, and optional activities can be tailored subject to availability and supplier confirmation. Contact our travel team with your preferred dates, destinations, group size, and any special requirements for a custom quotation.',
  },
  {
    question: 'Are flights included in Combass Holidays packages?',
    answer:
      'Airfare is not included in our standard Andaman Islands packages — guests arrange flights from their origin city to Port Blair independently. For Kenya safaris and all other international packages, please contact our team directly to confirm flight inclusion or to request flight booking assistance.',
  },
  {
    question: 'Which travel agency offers international holiday packages from Nagercoil?',
    answer:
      'Combass Holidays OPC Private Limited, based in Nagercoil, Kanyakumari District, Tamil Nadu, offers international holiday packages and safari planning from India. We serve customers from across Tamil Nadu and India for destinations including Kenya, Dubai, Maldives, Singapore, Europe, and more. Call 7418 97 7418 or email hello@combassholiday.com.',
  },
  {
    question: 'How can I confirm a booking with Combass Holidays?',
    answer:
      'All bookings, quotations, and confirmations are handled directly with our travel team in writing. Contact Combass Holidays via phone, WhatsApp, or email at hello@combassholiday.com for payment schedules and official booking confirmation.',
  },
] as const;
