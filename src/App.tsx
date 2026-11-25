/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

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
  const { recMode, reducedMotion } = useEditorialFlags();
  useIntersectionReveals(recMode || reducedMotion);

  return (
    <div className="min-h-screen relative">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* Subtle warm paper grain overlay */}
      <div aria-hidden="true" className="paper-grain" />

      {/* 1. HEADER (Desktop & Tablet >= 768px) */}
      <div className="desktop-header-wrap">
        <Header recMode={recMode} />
      </div>

      <main id="main-content">
        {/* 2. MOBILE HERO (<= 767px) */}
        <MobileHero recMode={recMode} reducedMotion={reducedMotion} />

        {/* 2. DESKTOP HERO MASTHEAD (untouched) */}
        <div className="desktop-hero">
          <HeroSection recMode={recMode} reducedMotion={reducedMotion} />
        </div>

        {/* 3. TAGLINE & 4. BURGUNDY BAND */}
        <TaglineAndBand />

        {/* 5. SERVICES */}
        <ServicesSection recMode={recMode} reducedMotion={reducedMotion} />

        {/* 6. ABOUT */}
        <AboutSection recMode={recMode} reducedMotion={reducedMotion} />

        {/* 7. GALLERY */}
        <GallerySection />

        {/* 8. REVIEWS */}
        <ReviewsSection recMode={recMode} reducedMotion={reducedMotion} />
      </main>

      {/* 9. BOOK YOUR VISIT / FOOTER */}
      <FooterSection />

      {/* Mobile Floating Call & WhatsApp Buttons */}
      <FloatingMobileActions recMode={recMode} />

      {/* Desktop Custom Cursor */}
      <CustomCursor recMode={recMode} reducedMotion={reducedMotion} />
    </div>
  );
}
