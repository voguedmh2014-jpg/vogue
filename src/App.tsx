import { lazy, Suspense, useEffect, useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { FloatingMobileActions } from './components/FloatingMobileActions';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MobileHero } from './components/MobileHero';
import { useEditorialFlags, useIntersectionReveals } from './hooks/useEditorialScroll';

const MOBILE_MQ = '(max-width: 819.98px)';

const TaglineAndBand = lazy(() =>
  import('./components/TaglineAndBand').then((m) => ({ default: m.TaglineAndBand })),
);
const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({ default: m.ServicesSection })),
);
const AboutSection = lazy(() =>
  import('./components/AboutSection').then((m) => ({ default: m.AboutSection })),
);
const GallerySection = lazy(() =>
  import('./components/GallerySection').then((m) => ({ default: m.GallerySection })),
);
const ReviewsSection = lazy(() =>
  import('./components/ReviewsSection').then((m) => ({ default: m.ReviewsSection })),
);
const FooterSection = lazy(() =>
  import('./components/FooterSection').then((m) => ({ default: m.FooterSection })),
);

const skeleton = (name: string) => (
  <div className={`section-skeleton skeleton-${name}`} aria-hidden="true" />
);

export default function App() {
  const { reducedMotion } = useEditorialFlags();
  // Read synchronously in the first render so the correct hero is painted
  // immediately (no blank frame), then follow resize and rotation.
  const [isMobileView, setIsMobileView] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(MOBILE_MQ).matches;
  });

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_MQ);
    const sync = () => setIsMobileView(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useIntersectionReveals(reducedMotion);

  return (
    <div className="min-h-screen relative">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* Subtle warm paper grain overlay */}
      <div aria-hidden="true" className="paper-grain" />

      {/* 1. HEADER (Desktop & Tablet >= 820px) */}
      {!isMobileView && (
        <div className="desktop-header-wrap">
          <Header />
        </div>
      )}

      <main id="main-content">
        {/* 2. MOBILE HERO (<= 819.98px) or DESKTOP MASTHEAD */}
        {isMobileView ? (
          <MobileHero reducedMotion={reducedMotion} />
        ) : (
          <div className="desktop-hero">
            <HeroSection reducedMotion={reducedMotion} />
          </div>
        )}

        {/* 3. TAGLINE & 4. BURGUNDY BAND */}
        <Suspense fallback={skeleton('tagline')}>
          <TaglineAndBand />
        </Suspense>

        {/* 5. SERVICES */}
        <Suspense fallback={skeleton('services')}>
          <ServicesSection reducedMotion={reducedMotion} />
        </Suspense>

        {/* 6. ABOUT */}
        <Suspense fallback={skeleton('about')}>
          <AboutSection reducedMotion={reducedMotion} />
        </Suspense>

        {/* 7. GALLERY */}
        <Suspense fallback={skeleton('gallery')}>
          <GallerySection />
        </Suspense>

        {/* 8. REVIEWS */}
        <Suspense fallback={skeleton('reviews')}>
          <ReviewsSection reducedMotion={reducedMotion} />
        </Suspense>
      </main>

      {/* 9. BOOK YOUR VISIT / FOOTER */}
      <Suspense fallback={skeleton('footer')}>
        <FooterSection />
      </Suspense>

      {/* Mobile Floating Call & WhatsApp Buttons */}
      <FloatingMobileActions />

      {/* Desktop Custom Cursor */}
      <CustomCursor reducedMotion={reducedMotion} />
    </div>
  );
}
