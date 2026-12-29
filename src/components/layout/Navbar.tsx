import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BRAND } from '../../data/brand';

interface NavbarProps {
  activePath: string;
  onNavigateHome: () => void;
  onNavigateRoute: (path: string) => void;
  onPlanSafari: () => void;
}

const LEFT_LINKS = [
  { label: 'Home', href: '#home', type: 'section' },
  { label: 'About', href: '#about', type: 'section' },
  { label: 'Destinations', href: '#destinations', type: 'section' },
  { label: 'Packages', href: '#packages', type: 'section' },
] as const;

const RIGHT_LINKS = [
  { label: 'Services', href: '/services', type: 'route' },
  { label: 'Safari', href: '#comparison', type: 'section' },
  { label: 'Stories', href: '#stories', type: 'section' },
  { label: 'Contact', href: '#contact', type: 'section' },
] as const;

const ALL_LINKS = [...LEFT_LINKS, ...RIGHT_LINKS] as const;

export function Navbar({
  activePath,
  onNavigateHome,
  onNavigateRoute,
  onPlanSafari,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isLegalPage = activePath !== '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (link: { href: string; type: 'section' | 'route' }) => {
    setMobileOpen(false);
    if (link.type === 'route') {
      onNavigateRoute(link.href);
      return;
    }
    if (isLegalPage) {
      onNavigateHome();
      window.setTimeout(() => {
        document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const lightBar = scrolled || isLegalPage;

  const pillClass = lightBar
    ? 'rounded-full bg-[#EEF2FA] px-4 py-2 text-[0.78rem] font-medium text-[#0A1128] transition hover:bg-[#1D4ED8] hover:text-white'
    : 'rounded-full bg-white/12 px-4 py-2 text-[0.78rem] font-medium text-white backdrop-blur-md transition hover:bg-[#2563EB] hover:text-white';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-400 ${
        lightBar && !mobileOpen
          ? 'border-b border-dashed border-[#0A1128]/16 bg-white/92 py-3 backdrop-blur-xl shadow-[0_8px_32px_rgba(5,8,20,0.06)]'
          : mobileOpen
            ? 'bg-[#050814] py-3'
            : 'border-b border-dashed border-white/18 bg-gradient-to-b from-[#050814]/70 via-[#050814]/25 to-transparent py-4'
      }`}
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 md:px-10 lg:px-14">
        {/* Left grouped pill nav (desktop) */}
        <nav
          aria-label="Primary navigation left"
          className="hidden items-center gap-2 xl:flex"
        >
          {LEFT_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link);
              }}
              className={pillClass}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Left mobile spacer / label */}
        <div className="flex items-center xl:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition cursor-pointer ${
              lightBar && !mobileOpen
                ? 'border-[#0A1128]/18 bg-[#EEF2FA] text-[#050814]'
                : 'border-white/28 bg-white/10 text-white backdrop-blur-sm'
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Centered official emblem + serif wordmark (matching reference header rhythm) */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick({ href: '#home', type: 'section' });
          }}
          aria-label="Combass Holidays — Back to top"
          className="flex flex-col items-center justify-center gap-0.5 select-none"
        >
          <img
            src={
              lightBar && !mobileOpen
                ? '/images/combass-emblem-light.png'
                : '/images/combass-emblem-dark.png'
            }
            alt="Combass Holidays emblem"
            className="h-8 w-8 object-contain md:h-9 md:w-9"
          />
          <span
            className={`font-display text-[1.08rem] leading-none font-medium tracking-[0.04em] md:text-[1.18rem] ${
              lightBar && !mobileOpen ? 'text-[#050814]' : 'text-white'
            }`}
          >
            Combass
          </span>
        </a>

        {/* Right grouped pill nav + Book now solid button */}
        <div className="flex items-center justify-end gap-2">
          <nav
            aria-label="Primary navigation right"
            className="hidden items-center gap-2 xl:flex"
          >
            {RIGHT_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link);
                }}
                className={
                  activePath === link.href
                    ? 'rounded-full bg-[#1D4ED8] px-4 py-2 text-[0.78rem] font-medium text-white transition'
                    : pillClass
                }
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onPlanSafari();
            }}
            className={`rounded-full px-5 py-2 text-[0.74rem] font-semibold tracking-[0.06em] transition cursor-pointer ${
              lightBar && !mobileOpen
                ? 'bg-[#050814] text-white hover:bg-[#1D4ED8]'
                : 'bg-[#1D4ED8] text-white shadow-[0_6px_22px_rgba(29,78,216,0.45)] hover:bg-[#2563EB]'
            }`}
          >
            <span className="hidden sm:inline">Book now</span>
            <span className="sm:hidden">Book</span>
          </button>
        </div>
      </div>

      {/* Mobile full-screen drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100dvh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[68px] bottom-0 z-30 flex flex-col justify-between overflow-y-auto bg-[#050814] px-6 py-8 xl:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {ALL_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link);
                  }}
                  className="border-b border-white/10 py-4 text-left font-display text-3xl font-light text-white transition hover:text-[#60A5FA]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-8 space-y-4 pb-16">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onPlanSafari();
                }}
                className="btn-royal w-full rounded-full"
              >
                Book Your Journey
              </button>
              <div className="text-center">
                <a
                  href={`tel:${BRAND.kenyaSpecialist.tel}`}
                  className="font-display text-2xl text-white"
                >
                  {BRAND.kenyaSpecialist.display}
                </a>
                <p className="mt-1 text-[0.65rem] tracking-[0.18em] text-[#93C5FD] uppercase">
                  {BRAND.tagline}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
