import { BRAND } from '../../data/brand';
import { BrandMark } from '../ui/BrandMark';

interface FooterProps {
  onNavigateRoute: (path: string) => void;
  onNavigateSection: (hash: string) => void;
}

export function Footer({ onNavigateRoute, onNavigateSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="section-obsidian border-t border-white/12 pt-20 pb-10">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid gap-12 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandMark tone="light" showTagline />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#B6C2D9]">
              {BRAND.secondaryTagline} Thoughtfully curated domestic holidays,
              honeymoon escapes, and East African safari experiences by{' '}
              {BRAND.legalName}.
            </p>
            <p className="mt-4 font-mono-meta text-[0.7rem] tracking-[0.12em] text-[#93C5FD]">
              GSTIN: {BRAND.gstin}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="eyebrow-light">Navigation</h3>
            <ul className="mt-5 space-y-3 text-sm text-[#CBD5E1]">
              {[
                ['Home', '#home'],
                ['About Us', '#about'],
                ['Destinations', '#destinations'],
                ['Packages', '#packages'],
                ['Travel Stories', '#stories'],
              ].map(([label, hash]) => (
                <li key={hash}>
                  <a
                    href={hash}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection(hash);
                    }}
                    className="transition hover:text-[#60A5FA]"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('/services');
                  }}
                  className="transition hover:text-[#60A5FA]"
                >
                  Our Services
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="eyebrow-light">Featured Journeys</h3>
            <ul className="mt-5 space-y-3 text-sm text-[#CBD5E1]">
              {[
                ['Andaman Islands Packages', '#packages'],
                ['Kashmir Valley Packages', '#packages'],
                ['Kenya vs Tanzania Safari', '#comparison'],
                ['Great Migration Calendar', '#migration'],
                ['The Kenya Grand Safari (8D)', '#grand-itinerary'],
                ['FAQs', '#faq'],
              ].map(([label, hash]) => (
                <li key={label}>
                  <a
                    href={hash}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection(hash);
                    }}
                    className="transition hover:text-[#60A5FA]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="eyebrow-light">Contact</h3>
            <address className="mt-5 not-italic text-sm leading-relaxed text-[#CBD5E1]">
              {BRAND.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <div className="mt-4 space-y-1.5 text-sm">
              {BRAND.emails.map((email) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className="block text-[#93C5FD] transition hover:text-white"
                >
                  {email}
                </a>
              ))}
            </div>
            <div className="mt-4 space-y-1 font-mono-meta text-xs text-[#CBD5E1]">
              {BRAND.phones.map((p) => (
                <a
                  key={p.display}
                  href={`tel:${p.tel}`}
                  className="block transition hover:text-[#60A5FA]"
                >
                  {p.display}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/12 pt-8 text-xs text-[#94A3B8] md:flex-row">
          <p>
            © {currentYear} {BRAND.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="/privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute('/privacy-policy');
              }}
              className="transition hover:text-[#60A5FA]"
            >
              Privacy Policy
            </a>
            <a
              href="/terms-and-conditions"
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute('/terms-and-conditions');
              }}
              className="transition hover:text-[#60A5FA]"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
