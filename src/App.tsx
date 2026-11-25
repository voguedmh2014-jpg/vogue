import { AboutSection } from './components/AboutSection';
import { CustomCursor } from './components/CustomCursor';
import { FloatingMobileActions } from './components/FloatingMobileActions';
import { FooterSection } from './components/FooterSection';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MobileHero } from './components/MobileHero';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { TaglineAndBand } from './components/TaglineAndBand';
import {
  useEditorialFlags,
  useIntersectionReveals,
} from './hooks/useEditorialScroll';

export default function App() {
  const { reducedMotion } = useEditorialFlags();
  useIntersectionReveals(reducedMotion);

  return (
    <div className="min-h-screen relative">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* Subtle warm paper grain overlay */}
      <div aria-hidden="true" className="paper-grain" />

      {/* 1. HEADER (Desktop & Tablet >= 768px) */}
      <div className="desktop-header-wrap">
        <Header />
      </div>

      <main id="main-content">
        {/* 2. MOBILE HERO (<= 767px) */}
        <MobileHero reducedMotion={reducedMotion} />

        {/* 2. DESKTOP HERO MASTHEAD (untouched) */}
        <div className="desktop-hero">
          <HeroSection reducedMotion={reducedMotion} />
        </div>

        {/* 3. TAGLINE & 4. BURGUNDY BAND */}
        <TaglineAndBand />

        {/* 5. SERVICES */}
        <ServicesSection reducedMotion={reducedMotion} />

        {/* 6. ABOUT */}
        <AboutSection reducedMotion={reducedMotion} />

        {/* 7. GALLERY */}
        <GallerySection />

        {/* 8. REVIEWS */}
        <ReviewsSection reducedMotion={reducedMotion} />
      </main>

      {/* 9. BOOK YOUR VISIT / FOOTER */}
      <FooterSection />

      {/* Mobile Floating Call & WhatsApp Buttons */}
      <FloatingMobileActions />

      {/* Desktop Custom Cursor */}
      <CustomCursor reducedMotion={reducedMotion} />
    </div>
  );
}
