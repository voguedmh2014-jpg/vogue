import React, { useEffect, useRef, useState } from 'react';
import { NAV_LINKS } from '../data/salonData';
import { BranchCallButton } from './BranchCallButton';

interface MobileHeroProps {
  reducedMotion: boolean;
}

const SERVICES = ['HAIR', 'SKIN', 'NAILS', 'MAKEUP'] as const;

export const MobileHero: React.FC<MobileHeroProps> = ({ reducedMotion }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const lineRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const dotRef = useRef<HTMLSpanElement | null>(null);
  const ribbonRef = useRef<HTMLDivElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    if (typeof window !== 'undefined' && window.innerWidth >= 820) return;

    const ease = 'cubic-bezier(0.2, 0.7, 0.2, 1)';
    const animations: Animation[] = [];

    lineRefs.current.forEach((el, idx) => {
      if (!el) return;
      animations.push(
        el.animate(
          [
            { opacity: 0, transform: 'translate3d(0, 26px, 0)' },
            { opacity: 1, transform: 'translate3d(0, 0, 0)' },
          ],
          {
            duration: 820,
            delay: idx * 90,
            easing: ease,
            fill: 'both',
          },
        ),
      );
    });

    if (dotRef.current) {
      animations.push(
        dotRef.current.animate(
          [
            { opacity: 0, transform: 'scale(0.3)' },
            { opacity: 1, transform: 'scale(1)' },
          ],
          {
            duration: 460,
            delay: 260,
            easing: 'cubic-bezier(0.3, 1.5, 0.5, 1)',
            fill: 'both',
          },
        ),
      );
    }

    if (ribbonRef.current) {
      animations.push(
        ribbonRef.current.animate(
          [{ transform: 'translate3d(-36px, 0, 0)' }, { transform: 'translate3d(0, 0, 0)' }],
          {
            duration: 1300,
            delay: 120,
            easing: ease,
            fill: 'both',
          },
        ),
      );
    }

    if (ctaRef.current) {
      animations.push(
        ctaRef.current.animate(
          [
            { opacity: 0, transform: 'translate3d(0, 12px, 0)' },
            { opacity: 1, transform: 'translate3d(0, 0, 0)' },
          ],
          {
            duration: 640,
            delay: 420,
            easing: ease,
            fill: 'both',
          },
        ),
      );
    }

    // Some webviews never advance WAAPI; land anything still running on its
    // final keyframe without touching timings or easings.
    const finishTimer = window.setTimeout(() => {
      for (const anim of animations) {
        const state = anim.playState;
        if (state !== 'finished' && state !== 'idle') anim.finish();
      }
    }, 3000);

    return () => {
      window.clearTimeout(finishTimer);
      animations.forEach((anim) => anim.cancel());
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      } else if (e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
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

    window.addEventListener('keydown', handleKey);

    // Close the drawer if the viewport grows into the desktop layout, so the
    // page cannot stay scroll-locked behind a hidden overlay.
    const desktopMq = window.matchMedia('(min-width: 820px)');
    const handleBreakpoint = () => {
      if (!desktopMq.matches) return;
      setMenuOpen(false);
      menuBtnRef.current?.focus();
    };
    desktopMq.addEventListener('change', handleBreakpoint);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
      desktopMq.removeEventListener('change', handleBreakpoint);
    };
  }, [menuOpen]);

  return (
    <>
      <section aria-label="Vogue-DMH Unisex Salon" className="m-hero">
        <div className="m-hero__shell">
          {/* 1. Header: VD monogram left + minimal 2-line menu icon right */}
          <header className="m-hero__header">
            <a href="#top" aria-label="Vogue-DMH Unisex Salon home" className="m-hero__logo-link">
              <img
                src="/img/logo-vd.svg"
                alt="VD Monogram"
                width={1535}
                height={1025}
                fetchPriority="high"
                decoding="sync"
                className="m-hero__logo-img"
              />
            </a>
            <button
              ref={menuBtnRef}
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="m-hero-drawer"
              onClick={() => setMenuOpen(true)}
              className="m-hero__menu-btn"
            >
              <span className="m-hero__menu-bars" aria-hidden="true">
                <span className="m-hero__menu-bar" />
                <span className="m-hero__menu-bar" />
              </span>
            </button>
          </header>

          {/* 2. Eyebrow with flanking 1px black lines filling remaining width */}
          <div className="m-hero__eyebrow">
            <span className="m-hero__eyebrow-line" aria-hidden="true" />
            <p className="m-hero__eyebrow-text">VOGUE DMH UNISEX SALON</p>
            <span className="m-hero__eyebrow-line" aria-hidden="true" />
          </div>

          {/* 3. Three centered italic headline lines with burgundy dot left of T */}
          <h1 className="m-hero__headline">
            <span className="m-hero__line-mask">
              <span
                ref={(el) => {
                  lineRefs.current[0] = el;
                }}
                className="m-hero__line-inner"
              >
                <span className="m-hero__t-wrap">
                  <span ref={dotRef} aria-hidden="true" className="m-hero__t-dot" />T
                </span>
                he art of
              </span>
            </span>
            <span className="m-hero__line-mask">
              <span
                ref={(el) => {
                  lineRefs.current[1] = el;
                }}
                className="m-hero__line-inner"
              >
                refined
              </span>
            </span>
            <span className="m-hero__line-mask m-hero__line-mask--last">
              <span
                ref={(el) => {
                  lineRefs.current[2] = el;
                }}
                className="m-hero__line-inner"
              >
                beauty
              </span>
            </span>
          </h1>

          {/* 4. Service row: HAIR • SKIN • NAILS • MAKEUP */}
          <ul className="m-hero__services" aria-label="Salon specialties">
            {SERVICES.map((label, idx) => (
              <React.Fragment key={label}>
                <li className="m-hero__service-label">{label}</li>
                {idx < SERVICES.length - 1 && (
                  <li aria-hidden="true" className="m-hero__service-dot" />
                )}
              </React.Fragment>
            ))}
          </ul>

          {/* 5. Focal visual (~45% of screen height): Ribbon behind model in one relative wrapper */}
          <div className="m-hero__visual">
            <div ref={ribbonRef} aria-hidden="true" className="m-hero__ribbon-wrap">
              <img
                src="/img/ribbon-mobile.avif"
                alt=""
                width={1800}
                height={920}
                fetchPriority="high"
                decoding="sync"
                className="m-hero__ribbon-img"
              />
            </div>
            <div className="m-hero__model-wrap">
              <img
                src="/img/model-mobile.avif"
                alt="Woman with long wavy copper hair flowing left, eyes closed, gold hoop earring, and burgundy satin camisole"
                width={1448}
                height={1086}
                fetchPriority="high"
                decoding="sync"
                className="m-hero__model-img"
              />
            </div>
          </div>

          {/* 6. Full-width 64px burgundy CTA button */}
          <div ref={ctaRef} className="m-hero__cta-wrap">
            <BranchCallButton variant="hero" direction="up" showArrow />
          </div>

          {/* 7. Bottom 1px burgundy horizontal line */}
          <div aria-hidden="true" className="m-hero__divider" />
        </div>

        {/* Mobile drawer overlay */}
        {menuOpen && (
          <div
            id="m-hero-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="m-hero__drawer"
          >
            <div className="m-hero__drawer-top">
              <img
                src="/img/logo-vd.svg"
                alt="VD Monogram"
                width={1535}
                height={1025}
                className="m-hero__logo-img"
              />
              <button
                ref={closeBtnRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={() => {
                  setMenuOpen(false);
                  menuBtnRef.current?.focus();
                }}
                className="m-hero__drawer-close"
              >
                ×
              </button>
            </div>
            <nav aria-label="Mobile navigation links" className="m-hero__drawer-nav">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="m-hero__drawer-link"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <BranchCallButton variant="drawer" direction="up" showArrow />
          </div>
        )}
      </section>

      <style>{`
        .m-hero {
          display: none;
        }

        @media (max-width: 819.98px) {
          .m-hero {
            display: block;
            background-color: #FCF4EF;
            color: #141414;
            overflow-x: clip;
          }

          .desktop-header-wrap,
          .desktop-hero {
            display: none !important;
          }

          .m-hero__shell {
            --m-px: 24px;
            min-height: 100svh;
            padding-top: calc(14px + env(safe-area-inset-top, 0px));
            padding-bottom: clamp(12px, 2svh, 18px);
            padding-inline: var(--m-px);
            display: flex;
            flex-direction: column;
            align-items: center;
          }

          /* 1. Header row */
          .m-hero__header {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: clamp(10px, 1.8svh, 16px);
          }

          .m-hero__logo-link {
            display: inline-flex;
            align-items: center;
            width: clamp(50px, 14vw, 60px);
            height: clamp(34px, 9.2vw, 40px);
          }

          .m-hero__logo-img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            object-position: left center;
            display: block;
          }

          .m-hero__menu-btn {
            display: inline-flex;
            align-items: center;
            justify-content: flex-end;
            min-width: 44px;
            min-height: 44px;
            padding: 0;
            border: 0;
            background: transparent;
            color: #141414;
            cursor: pointer;
          }

          .m-hero__menu-bars {
            display: flex;
            flex-direction: column;
            gap: 7px;
          }

          .m-hero__menu-bar {
            display: block;
            width: 24px;
            height: 2.5px;
            background-color: #141414;
          }

          /* 2. Eyebrow */
          .m-hero__eyebrow {
            width: 100%;
            display: flex;
            align-items: center;
            gap: clamp(12px, 3vw, 18px);
            margin-bottom: clamp(12px, 2svh, 18px);
          }

          .m-hero__eyebrow-line {
            flex: 1;
            height: 1px;
            background-color: rgba(20, 20, 20, 0.72);
          }

          .m-hero__eyebrow-text {
            margin: 0;
            font-family: "DM Sans", sans-serif;
            font-size: clamp(10.5px, 3vw, 12px);
            font-weight: 500;
            line-height: 1.2;
            letter-spacing: 0.25em;
            text-transform: uppercase;
            color: #141414;
            white-space: nowrap;
          }

          /* 3. Three-line italic headline */
          .m-hero__headline {
            margin: 0 0 clamp(10px, 1.8svh, 16px) 0;
            font-family: "Playfair Display", Georgia, serif;
            font-style: italic;
            font-weight: 500;
            font-size: clamp(44px, 16vw, 72px);
            line-height: 1.02;
            letter-spacing: -0.015em;
            text-align: center;
            color: #141414;
            position: relative;
            z-index: 3;
          }

          .m-hero__line-mask {
            display: block;
            overflow: hidden;
            padding-inline: 0.16em;
            padding-top: 0.06em;
            padding-bottom: 0.08em;
            margin-inline: -0.16em;
            margin-top: -0.06em;
            margin-bottom: -0.08em;
          }

          .m-hero__line-mask + .m-hero__line-mask {
            margin-top: -0.16em;
          }

          .m-hero__line-mask--last {
            padding-bottom: 0.18em;
            margin-bottom: -0.18em;
          }

          .m-hero__line-inner {
            display: inline-block;
          }

          .m-hero__t-wrap {
            position: relative;
            display: inline-block;
          }

          .m-hero__t-dot {
            position: absolute;
            top: 0.24em;
            left: 0.09em;
            width: clamp(7px, 2vw, 9px);
            height: clamp(7px, 2vw, 9px);
            border-radius: 50%;
            background-color: #7A0F2B;
            pointer-events: none;
          }

          /* 4. Service row */
          .m-hero__services {
            list-style: none;
            margin: 0 0 clamp(2px, 0.5svh, 6px) 0;
            padding: 0;
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: clamp(6px, 1.8vw, 12px);
            position: relative;
            z-index: 3;
          }

          .m-hero__service-label {
            font-family: "DM Sans", sans-serif;
            font-size: clamp(11px, 3.2vw, 13px);
            font-weight: 500;
            line-height: 1.2;
            letter-spacing: 0.25em;
            text-transform: uppercase;
            color: #141414;
            white-space: nowrap;
          }

          .m-hero__service-dot {
            width: 5.5px;
            height: 5.5px;
            border-radius: 50%;
            background-color: #7A0F2B;
            flex-shrink: 0;
          }

          /* 5. Hero visual (~45% of screen height) */
          .m-hero__visual {
            position: relative;
            width: 100%;
            flex: 1 1 auto;
            min-height: clamp(275px, 43svh, 390px);
            max-height: clamp(325px, 47svh, 435px);
            display: flex;
            align-items: flex-end;
            justify-content: center;
          }

          .m-hero__ribbon-wrap {
            position: absolute;
            top: 0;
            bottom: 0;
            left: calc(50% - 50vw);
            width: 100vw;
            pointer-events: none;
            z-index: 1;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .m-hero__ribbon-img {
            width: 104vw;
            max-width: none;
            height: auto;
            display: block;
            transform: translateY(-4%);
          }

          .m-hero__model-wrap {
            position: absolute;
            top: 0;
            bottom: 0;
            left: -20px;
            right: -20px;
            z-index: 2;
            pointer-events: none;
          }

          .m-hero__model-img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            object-position: center bottom;
            display: block;
            -webkit-mask-image: linear-gradient(to bottom, #000 80%, transparent);
            mask-image: linear-gradient(to bottom, #000 80%, transparent);
          }

          /* 6. CTA Button */
          .m-hero__cta-wrap {
            width: 100%;
            position: relative;
            z-index: 3;
            margin-top: clamp(-14px, -1.2svh, -4px);
            margin-bottom: clamp(16px, 2.2svh, 22px);
          }

          .m-hero__cta-btn {
            width: 100%;
            height: 64px;
            border-radius: 16px;
            background-color: #7A0F2B;
            color: #FFFFFF;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 14px;
            text-decoration: none;
            font-family: "DM Sans", sans-serif;
            font-size: clamp(12px, 3.2vw, 13.5px);
            font-weight: 600;
            line-height: 1;
            letter-spacing: 0.25em;
            text-transform: uppercase;
            white-space: nowrap;
            transition: background-color 200ms ease, transform 200ms ease;
          }

          .m-hero__cta-btn:active {
            background-color: #59091E;
            transform: scale(0.99);
          }

          .m-hero__cta-arrow {
            width: 20px;
            height: 13px;
            flex-shrink: 0;
          }

          /* 7. Bottom 1px divider */
          .m-hero__divider {
            width: 100%;
            height: 1px;
            background-color: #7A0F2B;
          }

          /* Drawer */
          .m-hero__drawer {
            position: fixed;
            inset: 0;
            z-index: 120;
            background-color: #FCF4EF;
            color: #141414;
            padding: 16px 24px 28px;
            padding-top: calc(14px + env(safe-area-inset-top, 0px));
            padding-bottom: calc(28px + env(safe-area-inset-bottom, 0px));
            display: flex;
            flex-direction: column;
            justify-content: space-between;
          }

          .m-hero__drawer-top {
            display: flex;
            align-items: center;
            justify-content: space-between;
            height: 44px;
          }

          .m-hero__drawer-top .m-hero__logo-img {
            width: 54px;
            height: 36px;
          }

          .m-hero__drawer-close {
            min-width: 44px;
            min-height: 44px;
            background: transparent;
            border: 0;
            color: #141414;
            font-size: 30px;
            line-height: 1;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: flex-end;
            padding: 0;
          }

          .m-hero__drawer-nav {
            display: flex;
            flex-direction: column;
            gap: 22px;
          }

          .m-hero__drawer-link {
            font-family: "Playfair Display", Georgia, serif;
            font-style: italic;
            font-size: 40px;
            line-height: 1.08;
            color: #141414;
            text-decoration: none;
          }

          @media (prefers-reduced-motion: reduce) {
            .m-hero__line-inner,
            .m-hero__t-dot,
            .m-hero__ribbon-wrap,
            .m-hero__cta-wrap {
              animation: none !important;
              transition: none !important;
              opacity: 1 !important;
              transform: none !important;
            }
          }
        }
      `}</style>
    </>
  );
};
