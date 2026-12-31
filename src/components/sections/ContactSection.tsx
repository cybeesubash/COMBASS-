import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BRAND, buildMailtoUrl, buildWhatsAppUrl } from '../../data/brand';
import { CATALOG_PACKAGES } from '../../data/catalog';
import { Reveal } from '../ui/Reveal';

interface ContactSectionProps {
  prefilledDestination?: string;
  prefilledPackage?: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  departureCity: string;
  destination: 'Kenya' | 'Tanzania' | 'Both';
  travelMonth: string;
  travellers: string;
  safariPackage: string;
  budgetRange: string;
  requirements: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

const BUDGET_OPTIONS = [
  'To be discussed on call',
  'Value / Classic Tier',
  'Upper Mid-Range',
  'Luxury / Bespoke',
] as const;

const PACKAGE_OPTIONS = [
  ...CATALOG_PACKAGES.map((p) => `${p.destination}: ${p.title}`),
  'Custom Kenya & Tanzania Itinerary',
  'International Enquiry (Dubai / Switzerland / Bali)',
  'Undecided — Recommend for me',
] as const;

function sanitizeSingleLine(value: string, maxLen: number): string {
  return value.replace(/[\r\n<>]/g, ' ').trim().slice(0, maxLen);
}

function validateForm(state: FormState): FormErrors {
  const errors: FormErrors = {};
  const name = state.fullName.trim();
  if (name.length < 2 || name.length > 100) {
    errors.fullName = 'Please enter your full name (2–100 characters).';
  }
  const email = state.email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 160) {
    errors.email = 'Please enter a valid email address.';
  }
  const phoneDigits = state.phone.replace(/[^\d+]/g, '');
  if (phoneDigits.length < 7 || phoneDigits.length > 18) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  }
  const departureCity = state.departureCity.trim();
  if (departureCity.length < 2 || departureCity.length > 100) {
    errors.departureCity = 'Enter your departure city (2–100 characters).';
  }
  const count = Number(state.travellers);
  if (!Number.isInteger(count) || count < 1 || count > 30) {
    errors.travellers = 'Enter a whole number of travellers between 1 and 30.';
  }
  if (!MONTHS.includes(state.travelMonth as (typeof MONTHS)[number])) {
    errors.travelMonth = 'Please select a valid travel month.';
  }
  if (
    state.destination !== 'Kenya' &&
    state.destination !== 'Tanzania' &&
    state.destination !== 'Both'
  ) {
    errors.destination = 'Please choose a preferred destination.';
  }
  if (state.requirements.length > 1000) {
    errors.requirements = 'Additional requirements must stay under 1,000 characters.';
  }
  return errors;
}

export function ContactSection({
  prefilledDestination,
  prefilledPackage,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    departureCity: '',
    destination: 'Kenya',
    travelMonth: 'August',
    travellers: '2',
    safariPackage: 'The Kenya Grand Safari',
    budgetRange: 'To be discussed on call',
    requirements: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);

  useEffect(() => {
    if (
      prefilledDestination === 'Kenya' ||
      prefilledDestination === 'Tanzania' ||
      prefilledDestination === 'Both'
    ) {
      setForm((prev) => ({ ...prev, destination: prefilledDestination }));
    }
  }, [prefilledDestination]);

  useEffect(() => {
    if (!prefilledPackage) return;
    const matched = PACKAGE_OPTIONS.find(
      (opt) => opt === prefilledPackage || opt.endsWith(`: ${prefilledPackage}`)
    );
    if (matched) {
      setForm((prev) => ({
        ...prev,
        safariPackage: matched,
        destination: matched.startsWith('Kenya:') ? 'Kenya' : prev.destination,
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        requirements: `Interested in exploring: ${sanitizeSingleLine(prefilledPackage, 80)}.`,
      }));
    }
  }, [prefilledPackage]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatusError(null);
    setCopied(false);

    const validationErrors = validateForm(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setPreparedSummary(null);
      setStatusError('Please review the highlighted fields before preparing your enquiry.');
      return;
    }

    const lines = [
      'African Safari Enquiry — Combass Holidays',
      `Name: ${sanitizeSingleLine(form.fullName, 100)}`,
      `Email: ${sanitizeSingleLine(form.email, 160)}`,
      `Phone / WhatsApp: ${sanitizeSingleLine(form.phone, 24)}`,
      `Departure City: ${sanitizeSingleLine(form.departureCity, 100)}`,
      `Preferred Destination: ${form.destination}`,
      `Travel Month: ${form.travelMonth}`,
      `Travellers: ${form.travellers}`,
      `Safari Package: ${form.safariPackage}`,
      `Budget Range: ${form.budgetRange}`,
    ];
    if (form.requirements.trim()) {
      lines.push(
        `Additional Requirements: ${sanitizeSingleLine(form.requirements, 1000)}`
      );
    }

    setPreparedSummary(lines.join('\n'));
  };

  const handleCopy = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setStatusError(
        'Could not copy automatically. Please use WhatsApp or Email below.'
      );
    }
  };

  const inputClass =
    'w-full border border-[#0F1D44]/22 bg-[#FFFFFF] px-4 py-3 text-sm text-[#050814] placeholder:text-[#475569]/60 transition focus:border-[#2563EB] focus:outline-none';
  const labelClass =
    'mb-1.5 block font-mono-meta text-[0.65rem] font-medium tracking-[0.16em] text-[#0F1D44] uppercase';

  return (
    <section
      id="contact"
      className="section-ivory relative py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Left: Official company details */}
          <Reveal className="lg:col-span-5">
            <p className="eyebrow-dark">13 — Plan Your Safari</p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,4.8vw,4.1rem)] leading-[1.03] font-light text-[#050814]">
              Speak With Our Safari Desk
            </h2>
            <p className="mt-5 text-[0.96rem] leading-relaxed text-[#475569]">
              Share your preferred season, destination, and party size. Our team
              in Nagercoil will prepare a tailored proposal with current lodge
              availability, park tariffs, and flight routing options.
            </p>

            {/* Specialist highlight */}
            <div className="mt-8 border border-[#2563EB]/55 bg-[#050814] p-6 text-[#FFFFFF]">
              <p className="eyebrow-light">{BRAND.kenyaSpecialist.label}</p>
              <a
                href={`tel:${BRAND.kenyaSpecialist.tel}`}
                className="mt-2 block font-display text-4xl font-light text-[#2563EB] transition hover:text-[#93C5FD]"
              >
                {BRAND.kenyaSpecialist.display}
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hello Combass Holidays, I would like to speak with your Kenya Safari Specialist about planning an African safari.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 font-mono-meta text-[0.7rem] tracking-[0.16em] text-[#FFFFFF] uppercase underline decoration-[#2563EB] underline-offset-4 transition hover:text-[#2563EB]"
              >
                <MessageCircle className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>

            <div className="mt-9 space-y-6 border-t border-[#0F1D44]/15 pt-8 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#050814]">{BRAND.legalName}</p>
                  <address className="mt-1 not-italic leading-relaxed text-[#475569]">
                    {BRAND.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <p className="mt-2 font-mono-meta text-[0.68rem] tracking-[0.12em] text-[#1D4ED8]">
                    GSTIN: {BRAND.gstin}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <div className="space-y-1">
                  {BRAND.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="block text-[#0F1D44] underline decoration-[#0F1D44]/25 underline-offset-4 transition hover:text-[#1D4ED8]"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <div className="space-y-1">
                  {BRAND.phones.map((p) => (
                    <p key={p.display} className="text-[#475569]">
                      <a
                        href={`tel:${p.tel}`}
                        className="font-medium text-[#050814] hover:text-[#1D4ED8]"
                      >
                        {p.display}
                      </a>{' '}
                      <span className="text-xs">— {p.role}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Validated Enquiry Form */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#0F1D44]/16 bg-[#EEF2FA]/65 p-6 md:p-10"
            >
              <div className="mb-6 flex items-start gap-3 border-b border-[#0F1D44]/12 pb-5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-[#475569]">
                  <strong className="text-[#050814]">Direct Dispatch Notice:</strong>{' '}
                  This site does not store form submissions on a backend server.
                  Validating this form prepares your structured enquiry ready to
                  send directly via WhatsApp or your email app.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className={labelClass}>
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm({ ...form, fullName: e.target.value })
                    }
                    className={inputClass}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-[#8C2D19]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={160}
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputClass}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#8C2D19]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className={labelClass}>
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    maxLength={24}
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={inputClass}
                    placeholder="+91 ..."
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-[#8C2D19]">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="departureCity" className={labelClass}>
                    Departure City *
                  </label>
                  <input
                    id="departureCity"
                    name="departureCity"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="address-level2"
                    value={form.departureCity}
                    onChange={(e) =>
                      setForm({ ...form, departureCity: e.target.value })
                    }
                    className={inputClass}
                    placeholder="e.g. Chennai"
                    aria-invalid={Boolean(errors.departureCity)}
                    aria-describedby={
                      errors.departureCity ? 'departureCity-error' : undefined
                    }
                  />
                  {errors.departureCity && (
                    <p id="departureCity-error" className="mt-1 text-xs text-[#8C2D19]">
                      {errors.departureCity}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="destination" className={labelClass}>
                    Preferred Destination *
                  </label>
                  <select
                    id="destination"
                    name="destination"
                    value={form.destination}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        destination: e.target.value as FormState['destination'],
                      })
                    }
                    className={inputClass}
                  >
                    <option value="Kenya">Kenya — Masai Mara Circuit</option>
                    <option value="Tanzania">Tanzania — Serengeti Circuit</option>
                    <option value="Both">Both — Kenya &amp; Tanzania</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="travelMonth" className={labelClass}>
                    Travel Month *
                  </label>
                  <select
                    id="travelMonth"
                    name="travelMonth"
                    value={form.travelMonth}
                    onChange={(e) =>
                      setForm({ ...form, travelMonth: e.target.value })
                    }
                    className={inputClass}
                  >
                    {MONTHS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="travellers" className={labelClass}>
                    Number of Travellers *
                  </label>
                  <input
                    id="travellers"
                    name="travellers"
                    type="number"
                    min={1}
                    max={30}
                    required
                    value={form.travellers}
                    onChange={(e) =>
                      setForm({ ...form, travellers: e.target.value })
                    }
                    className={inputClass}
                    aria-invalid={Boolean(errors.travellers)}
                  />
                  {errors.travellers && (
                    <p className="mt-1 text-xs text-[#8C2D19]">
                      {errors.travellers}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="safariPackage" className={labelClass}>
                    Preferred Safari Package
                  </label>
                  <select
                    id="safariPackage"
                    name="safariPackage"
                    value={form.safariPackage}
                    onChange={(e) =>
                      setForm({ ...form, safariPackage: e.target.value })
                    }
                    className={inputClass}
                  >
                    {PACKAGE_OPTIONS.map((pkg) => (
                      <option key={pkg} value={pkg}>
                        {pkg}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="budgetRange" className={labelClass}>
                    Budget Range
                  </label>
                  <select
                    id="budgetRange"
                    name="budgetRange"
                    value={form.budgetRange}
                    onChange={(e) =>
                      setForm({ ...form, budgetRange: e.target.value })
                    }
                    className={inputClass}
                  >
                    {BUDGET_OPTIONS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="requirements" className={labelClass}>
                    Additional Requirements
                  </label>
                  <textarea
                    id="requirements"
                    name="requirements"
                    rows={4}
                    maxLength={1000}
                    value={form.requirements}
                    onChange={(e) =>
                      setForm({ ...form, requirements: e.target.value })
                    }
                    className={inputClass}
                    placeholder="Share optional hot-air balloon interest or any special requests..."
                  />
                  {errors.requirements && (
                    <p className="mt-1 text-xs text-[#8C2D19]">
                      {errors.requirements}
                    </p>
                  )}
                </div>
              </div>

              {statusError && (
                <div
                  role="alert"
                  className="mt-5 border border-[#8C2D19]/35 bg-[#8C2D19]/8 px-4 py-3 text-sm text-[#8C2D19]"
                >
                  {statusError}
                </div>
              )}

              <div className="mt-7">
                <button type="submit" className="btn-forest w-full sm:w-auto">
                  Prepare Safari Enquiry
                </button>
              </div>

              {preparedSummary && (
                <div
                  role="status"
                  className="mt-7 border border-[#0F1D44]/30 bg-[#FFFFFF] p-6"
                >
                  <p className="eyebrow-dark">
                    Enquiry Ready — Choose How to Send
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                    No information has been sent or stored automatically. Use one
                    of the direct channels below to transmit your enquiry to
                    Combass Holidays.
                  </p>
                  <pre className="mt-4 max-h-52 overflow-auto whitespace-pre-wrap border border-[#0F1D44]/12 bg-[#FFFFFF] p-4 font-mono-meta text-xs leading-relaxed text-[#050814]">
                    {preparedSummary}
                  </pre>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl(preparedSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold py-2.5 text-[0.7rem]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send via WhatsApp
                    </a>
                    <a
                      href={buildMailtoUrl(
                        `African Safari Enquiry — ${form.destination}`,
                        preparedSummary
                      )}
                      className="btn-forest py-2.5 text-[0.7rem]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Open in Email App
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="btn-outline-dark py-2.5 text-[0.7rem]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          Copy Summary
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
