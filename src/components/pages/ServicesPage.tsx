import { ArrowLeft, MessageCircle, Phone } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../../data/brand';
import { SERVICES_INTRO } from '../../data/services';
import { ServicesSection } from '../sections/ServicesSection';

interface ServicesPageProps {
  onBackHome: () => void;
  onExplorePackages: () => void;
}

export function ServicesPage({
  onBackHome,
  onExplorePackages,
}: ServicesPageProps) {
  return (
    <main id="main-content" className="min-h-screen bg-[#050814] text-white">
      {/* Dedicated Services Hero Banner */}
      <section className="relative overflow-hidden border-b border-white/14 bg-gradient-to-b from-[#0A1128] via-[#050814] to-[#050814] pt-32 pb-16 md:pt-36 md:pb-20">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/6 px-4 py-2 text-xs font-semibold tracking-[0.12em] text-white uppercase transition hover:border-[#60A5FA] hover:text-[#93C5FD] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Home
          </button>

          <h1 className="mt-8 font-display text-[clamp(3rem,6.5vw,5.4rem)] leading-[0.98] font-light text-white">
            {SERVICES_INTRO.heading}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#93C5FD]">
            “{SERVICES_INTRO.heroPitch}”
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#CBD5E1]">
            {SERVICES_INTRO.body}
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <a
              href={buildWhatsAppUrl(
                'Hello Combass Holidays! I would like to discuss your travel packages and end-to-end services.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-royal rounded-full"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Travel Desk
            </a>
            <a
              href={`tel:${BRAND.kenyaSpecialist.tel}`}
              className="btn-outline-light rounded-full"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {BRAND.kenyaSpecialist.display}
            </a>
          </div>
        </div>
      </section>

      <ServicesSection standalone onExplorePackages={onExplorePackages} />
    </main>
  );
}
