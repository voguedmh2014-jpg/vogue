import React, { useEffect, useRef, useState } from 'react';
import { NAV_LINKS } from '../data/salonData';
import { resolveActiveSection } from '../utils/salonLogic';
import { subscribeScrollFrame } from '../hooks/useEditorialScroll';
import { BranchCallButton } from './BranchCallButton';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState<string>('');
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [underlineStyle, setUnderlineStyle] = useState<{
    x: number;
    width: number;
    visible: boolean;
  }>({ x: 0, width: 0, visible: false });

  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  // Shared scroll loop for header glass + scroll-spy
  useEffect(() => {
    return subscribeScrollFrame(({ scrollY }) => {
      setScrolled(scrollY > 24);
      const anchors = NAV_LINKS.map((item) => {
        const target = document.getElementById(item.id);
        return {
          id: item.id,
          top: target ? target.getBoundingClientRect().top + scrollY : Infinity,
        };
      });
      setActiveNav(resolveActiveSection(anchors, scrollY, 200));
    });
  }, []);

  // Measure sliding burgundy underline position
  useEffect(() => {
    const targetId = hoveredNav ?? activeNav;
    const navEl = navRef.current;
    const linkEl = targetId ? linkRefs.current[targetId] : null;
    if (!navEl || !linkEl) {
      setUnderlineStyle((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    const navRect = navEl.getBoundingClientRect();
    const linkRect = linkEl.getBoundingClientRect();
    setUnderlineStyle({
      x: linkRect.left - navRect.left,
      width: linkRect.width,
      visible: true,
    });
  }, [hoveredNav, activeNav]);

  // Mobile overlay focus trap & Escape handling
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (e.key === 'Tab' && overlayRef.current) {
        const focusables = overlayRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // Close the drawer if the viewport grows into the desktop layout, so the
    // page cannot stay scroll-locked behind a hidden overlay.
    const desktopMq = window.matchMedia('(min-width: 820px)');
    const handleBreakpoint = () => {
      if (!desktopMq.matches) return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    desktopMq.addEventListener('change', handleBreakpoint);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      desktopMq.removeEventListener('change', handleBreakpoint);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="artboard-wrap header-inner">
          {/* Left: VD Monogram */}
          <a href="#top" aria-label="Vogue-DMH Unisex Salon home" className="header-logo-link">
            <img
              src="/assets/vogue-black-logo.png"
              alt="VD Monogram"
              width={1535}
              height={1025}
              className="w-full h-full object-contain object-left block"
            />
          </a>

          {/* Desktop Nav (hidden < 820px via tokens.css) */}
          <nav
            ref={navRef}
            aria-label="Primary navigation"
            className="header-desktop-nav"
            onMouseLeave={() => setHoveredNav(null)}
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                ref={(el) => {
                  linkRefs.current[item.id] = el;
                }}
                href={item.href}
                onMouseEnter={() => setHoveredNav(item.id)}
                onFocus={() => setHoveredNav(item.id)}
                onBlur={() => setHoveredNav(null)}
                className="micro-label whitespace-nowrap shrink-0 no-underline"
                style={{ color: 'var(--ink)' }}
              >
                {item.label}
              </a>
            ))}
            <span
              aria-hidden="true"
              className="nav-underline"
              style={{
                width: `${underlineStyle.width}px`,
                transform: `translateX(${underlineStyle.x}px) scaleX(${underlineStyle.visible ? 1 : 0})`,
                opacity: underlineStyle.visible ? 1 : 0,
              }}
            />
          </nav>

          {/* Desktop CTA */}
          <div className="header-desktop-cta-slot shrink-0">
            <BranchCallButton variant="header" direction="down" />
          </div>

          {/* Mobile Menu Trigger (< 820px via tokens.css) */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-overlay"
            aria-label="Open navigation menu"
            onClick={() => setMenuOpen(true)}
            className="header-mobile-trigger"
          >
            <span className="micro-label">MENU</span>
            <span className="flex flex-col gap-[5px]" aria-hidden="true">
              <span className="block w-[20px] h-[1px] bg-[#111111]" />
              <span className="block w-[20px] h-[1px] bg-[#111111]" />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Cream Overlay */}
      {menuOpen && (
        <div
          id="mobile-nav-overlay"
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-[100] flex flex-col justify-between min-[820px]:hidden"
          style={{
            backgroundColor: 'var(--paper)',
            padding: 'calc(20 * var(--u))',
            paddingTop: 'calc(14 * var(--u) + env(safe-area-inset-top, 0px))',
            paddingBottom: 'calc(28 * var(--u) + env(safe-area-inset-bottom, 0px))',
          }}
        >
          <div className="flex items-center justify-between h-[44px]">
            <img
              src="/assets/vogue-black-logo.png"
              alt="VD Monogram"
              width={1535}
              height={1025}
              style={{ width: 'calc(56 * var(--u))', height: 'calc(40 * var(--u))' }}
              className="object-contain object-left"
            />
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => {
                setMenuOpen(false);
                menuButtonRef.current?.focus();
              }}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center bg-transparent border-0 text-[#111111] cursor-pointer"
              style={{ minWidth: '44px', minHeight: '44px', fontSize: '28px', lineHeight: 1 }}
            >
              ×
            </button>
          </div>

          <nav
            aria-label="Mobile sections"
            className="flex flex-col"
            style={{ gap: 'calc(24 * var(--u))' }}
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-display no-underline text-[#111111]"
                style={{
                  fontSize: 'calc(48 * var(--u))',
                  fontWeight: 500,
                  lineHeight: 1.05,
                  letterSpacing: '-0.015em',
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <BranchCallButton variant="drawer" direction="up" />
        </div>
      )}
      <style>{`
        @media (max-width: 819.98px) {
          .header-desktop-cta-slot {
            display: none;
          }
        }
      `}</style>
    </>
  );
};
