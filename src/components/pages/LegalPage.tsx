import { ArrowLeft } from 'lucide-react';
import { BRAND } from '../../data/brand';

interface LegalPageProps {
  type: 'privacy' | 'terms';
  onBack: () => void;
}

export function LegalPage({ type, onBack }: LegalPageProps) {
  const isPrivacy = type === 'privacy';

  return (
    <main className="section-ivory min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-3xl px-5 md:px-10">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 font-mono-meta text-xs tracking-[0.18em] text-[#0F1D44] uppercase transition hover:text-[#1D4ED8] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Safari Comparison
        </button>

        <p className="eyebrow-dark mt-10">Legal Notice</p>
        <h1 className="mt-3 font-display text-4xl font-light text-[#050814] md:text-5xl">
          {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        </h1>
        <p className="mt-3 font-mono-meta text-xs tracking-[0.12em] text-[#1D4ED8]">
          {BRAND.legalName} · GSTIN: {BRAND.gstin}
        </p>

        <div className="mt-10 space-y-8 border-t border-[#0F1D44]/15 pt-10 text-sm leading-[1.85] text-[#475569]">
          {isPrivacy ? (
            <>
              <section>
                <h2 className="font-display text-2xl font-normal text-[#050814]">
                  1. Information Handling on This Website
                </h2>
                <p className="mt-2">
                  This website presents destination research and safari package
                  outlines published by {BRAND.legalName}. The enquiry form
                  operates directly in your browser: it does not transmit data to
                  an automated backend database or store personal information in
                  browser cookies or local storage.
                </p>
              </section>
              <section>
                <h2 className="font-display text-2xl font-normal text-[#050814]">
                  2. Direct WhatsApp &amp; Email Enquiries
                </h2>
                <p className="mt-2">
                  When you choose to open a prepared enquiry via WhatsApp or your
                  email client, the message is transmitted directly through those
                  external services to {BRAND.primaryEmail} or our Kenya Safari
                  Specialist line ({BRAND.kenyaSpecialist.display}). Personal
                  details you voluntarily share are used solely to respond to your
                  travel enquiry.
                </p>
              </section>
              <section>
                <h2 className="font-display text-2xl font-normal text-[#050814]">
                  3. Contact for Privacy Requests
                </h2>
                <p className="mt-2">
                  To request clarification, correction, or deletion of personal
                  correspondence shared with our team, contact us at{' '}
                  <a
                    href={`mailto:${BRAND.primaryEmail}`}
                    className="text-[#0F1D44] underline"
                  >
                    {BRAND.primaryEmail}
                  </a>{' '}
                  or write to {BRAND.addressSingleLine}.
                </p>
              </section>
            </>
          ) : (
            <>
              <section>
                <h2 className="font-display text-2xl font-normal text-[#050814]">
                  1. Informational Purpose &amp; Reference Tariffs
                </h2>
                <p className="mt-2">
                  Content on this website is adapted from the destination research
                  report prepared by {BRAND.legalName}. Published park entry fees
                  (2026 / 2026–27 reference tariffs), transfer durations, and
                  migration calendars are indicative only and must be reconfirmed
                  for exact travel dates before booking.
                </p>
              </section>
              <section>
                <h2 className="font-display text-2xl font-normal text-[#050814]">
                  2. Wildlife &amp; Migration Disclaimer
                </h2>
                <p className="mt-2">
                  Wild animal sightings — including members of the Big Five and
                  particularly rhinoceros — as well as Great Wildebeest Migration
                  movements and Mara River crossings depend on rainfall, grazing
                  conditions, weather, and natural behaviour. Neither sightings nor
                  river crossings can be guaranteed.
                </p>
              </section>
              <section>
                <h2 className="font-display text-2xl font-normal text-[#050814]">
                  3. Packages, Pricing &amp; Quotations
                </h2>
                <p className="mt-2">
                  Listed safari packages display “Price on Request.” No binding
                  offer, hotel reservation, airline schedule, or package price is
                  confirmed until issued in a written quotation from{' '}
                  {BRAND.legalName} reflecting availability, taxes, park fees,
                  concession charges, and agreed booking terms.
                </p>
              </section>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
