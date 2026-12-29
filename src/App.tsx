import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { IntroSequence } from './components/ui/IntroSequence';
import { FloatingContact } from './components/ui/FloatingContact';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { DiscoverySearchSection } from './components/sections/DiscoverySearchSection';
import { WorldAwaitsBanner } from './components/sections/WorldAwaitsBanner';
import { AboutSection } from './components/sections/AboutSection';
import { BookingProcessSection } from './components/sections/BookingProcessSection';
import { YourTimeBannerSection } from './components/sections/YourTimeBannerSection';
import { DestinationIndexSection } from './components/sections/DestinationIndexSection';
import { TiltedCarouselSection } from './components/sections/TiltedCarouselSection';
import { ReelsShowcaseSection } from './components/sections/ReelsShowcaseSection';
import { GlobalDestinationsSection } from './components/sections/GlobalDestinationsSection';
import { GlobalPackagesSection } from './components/sections/GlobalPackagesSection';
import { EditorialIntroSection } from './components/sections/EditorialIntroSection';
import { ComparisonSection } from './components/sections/ComparisonSection';
import { WildlifeSection } from './components/sections/WildlifeSection';
import { BigFiveSection } from './components/sections/BigFiveSection';
import { MigrationTimelineSection } from './components/sections/MigrationTimelineSection';
import { ParkFeesSection } from './components/sections/ParkFeesSection';
import { LogisticsSection } from './components/sections/LogisticsSection';
import { LandscapesGallerySection } from './components/sections/LandscapesGallerySection';
import { DestinationsSection } from './components/sections/DestinationsSection';
import { GrandItinerarySection } from './components/sections/GrandItinerarySection';
import { FinalVerdictSection } from './components/sections/FinalVerdictSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { StoriesAndTestimonialsSection } from './components/sections/StoriesAndTestimonialsSection';
import { PolaroidStripSection } from './components/sections/PolaroidStripSection';
import { FaqSection } from './components/sections/FaqSection';
import { LuxuryCtaSection } from './components/sections/LuxuryCtaSection';
import { ContactSection } from './components/sections/ContactSection';
import { LegalPage } from './components/pages/LegalPage';
import { ServicesPage } from './components/pages/ServicesPage';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { buildStructuredData } from './seo/structuredData';
import { applySeoMeta, SEO_ROUTES } from './seo/useSeoMeta';

const VALID_PATHS = new Set([
  '/',
  '/services',
  '/privacy-policy',
  '/terms-and-conditions',
]);

function normalizePath(pathname: string): string {
  return VALID_PATHS.has(pathname) ? pathname : '/';
}

export function App() {
  useSmoothScroll();

  const [route, setRoute] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [introDone, setIntroDone] = useState(false);
  const [prefilledDestination, setPrefilledDestination] = useState<string>();
  const [prefilledPackage, setPrefilledPackage] = useState<string>();

  const handleIntroComplete = useCallback(() => setIntroDone(true), []);

  useEffect(() => {
    const ldId = 'combass-structured-data';
    let script = document.getElementById(ldId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = ldId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(buildStructuredData());

    const siteUrl = import.meta.env.VITE_SITE_URL;
    if (typeof siteUrl === 'string' && siteUrl.startsWith('https://')) {
      const cleanBase = siteUrl.replace(/\/$/, '');
      const canonicalHref = `${cleanBase}${route === '/' ? '/' : route}`;
      let link = document.querySelector(
        'link[rel="canonical"]'
      ) as HTMLLinkElement | null;
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = canonicalHref;
    }

    // Update title + description per route
    const seoConfig = SEO_ROUTES[route] ?? SEO_ROUTES['/'];
    applySeoMeta(seoConfig);
  }, [route]);

  useEffect(() => {
    const onPopState = () => setRoute(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateRoute = (path: string) => {
    const safePath = normalizePath(path);
    if (window.location.pathname !== safePath) {
      window.history.pushState({}, '', safePath);
    }
    setRoute(safePath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (hash: string) => {
    if (route !== '/') {
      window.history.pushState({}, '', '/');
      setRoute('/');
      window.setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 90);
      return;
    }
    document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePlanJourney = (destination = 'Kenya', pkg?: string) => {
    setPrefilledDestination(destination);
    if (pkg) setPrefilledPackage(pkg);
    scrollToSection('#contact');
  };

  const handleSearchDestination = (rawQuery: string) => {
    const q = rawQuery.toLowerCase();
    if (q.includes('andaman') || q.includes('havelock') || q.includes('neil') || q.includes('port blair')) {
      scrollToSection('#packages');
    } else if (q.includes('kashmir') || q.includes('srinagar') || q.includes('gulmarg') || q.includes('pahalgam')) {
      scrollToSection('#packages');
    } else if (q.includes('kenya') || q.includes('mara') || q.includes('safari') || q.includes('serengeti') || q.includes('tanzania')) {
      scrollToSection('#comparison');
    } else {
      handlePlanJourney('Both', rawQuery);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="min-h-screen w-full overflow-x-clip bg-[#050814]"
        data-intro-done={introDone ? 'true' : 'false'}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:uppercase"
        >
          Skip to main content
        </a>

        {route === '/' && <IntroSequence onComplete={handleIntroComplete} />}

        <Navbar
          activePath={route}
          onNavigateHome={() => navigateRoute('/')}
          onNavigateRoute={navigateRoute}
          onPlanSafari={() => handlePlanJourney('Kenya')}
        />

        {route === '/services' ? (
          <ServicesPage
            onBackHome={() => navigateRoute('/')}
            onExplorePackages={() => scrollToSection('#packages')}
          />
        ) : route === '/privacy-policy' ? (
          <LegalPage type="privacy" onBack={() => navigateRoute('/')} />
        ) : route === '/terms-and-conditions' ? (
          <LegalPage type="terms" onBack={() => navigateRoute('/')} />
        ) : (
          <main id="main-content">
            {/* 1. Hero · 2. Discover & Search · 3. World Awaits · 4. Travel Packages (Starting at Page 4) */}
            <HeroSection
              onExploreDestinations={() => scrollToSection('#packages')}
              onPlanJourney={() => handlePlanJourney('Kenya')}
              onOpenServices={() => navigateRoute('/services')}
            />
            <DiscoverySearchSection onSearchDestination={handleSearchDestination} />
            <WorldAwaitsBanner />
            <GlobalPackagesSection
              onEnquirePackage={(pkgTitle, dest) =>
                handlePlanJourney(dest, pkgTitle)
              }
            />
            <ServicesSection
              onOpenServicesPage={() => navigateRoute('/services')}
              onExplorePackages={() => scrollToSection('#packages')}
            />
            <AboutSection
              onExplorePackages={() => scrollToSection('#packages')}
            />
            <BookingProcessSection />
            <YourTimeBannerSection
              onPlanJourney={() => handlePlanJourney('Kenya')}
              onExplorePackages={() => scrollToSection('#packages')}
            />
            <DestinationIndexSection onSelectTarget={scrollToSection} />
            <TiltedCarouselSection onSelectTarget={scrollToSection} />
            <ReelsShowcaseSection />
            <GlobalDestinationsSection
              onEnquireDestination={(dest) => handlePlanJourney('Both', dest)}
              onScrollToSection={scrollToSection}
            />

            {/* Featured African Safari Report: Kenya Masai Mara vs Tanzania Serengeti */}
            <EditorialIntroSection />
            <ComparisonSection />
            <WildlifeSection />
            <BigFiveSection />
            <MigrationTimelineSection />
            <ParkFeesSection />
            <LogisticsSection />
            <LandscapesGallerySection />
            <DestinationsSection
              onExploreDestination={(dest) => handlePlanJourney('Kenya', dest)}
            />
            <GrandItinerarySection
              onEnquireGrandSafari={() =>
                handlePlanJourney('Kenya', 'The Kenya Grand Safari')
              }
            />
            <FinalVerdictSection />

            {/* Staggered Stories, Polaroid Wall, FAQ, CTA & Contact */}
            <StoriesAndTestimonialsSection />
            <PolaroidStripSection />
            <FaqSection />
            <LuxuryCtaSection onPlanKenyaSafari={() => handlePlanJourney('Kenya')} />
            <ContactSection
              prefilledDestination={prefilledDestination}
              prefilledPackage={prefilledPackage}
            />
          </main>
        )}

        <Footer
          onNavigateRoute={navigateRoute}
          onNavigateSection={scrollToSection}
        />
        <FloatingContact />
      </div>
    </MotionConfig>
  );
}

export default App;
