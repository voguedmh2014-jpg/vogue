import React, { useEffect, useRef, useState } from 'react';
import { GALLERY_ITEMS } from '../data/salonData';
import { nextIndex, prevIndex } from '../utils/salonLogic';

export const GallerySection: React.FC = () => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const lightboxRef = useRef<HTMLDivElement | null>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const isLightboxOpen = lightboxIdx !== null;

  // Lightbox keyboard & focus trap — focus only when it opens, not on index change
  useEffect(() => {
    if (!isLightboxOpen) return;
    document.body.style.overflow = 'hidden';
    lightboxCloseRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setLightboxIdx(null);
        lastTriggerRef.current?.focus();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setLightboxIdx((curr) => (curr === null ? 0 : nextIndex(curr, GALLERY_ITEMS.length)));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setLightboxIdx((curr) => (curr === null ? 0 : prevIndex(curr, GALLERY_ITEMS.length)));
      } else if (e.key === 'Tab' && lightboxRef.current) {
        const focusables =
          lightboxRef.current.querySelectorAll<HTMLElement>('button:not([disabled])');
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
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isLightboxOpen]);

  const activeLightboxItem = lightboxIdx !== null ? (GALLERY_ITEMS[lightboxIdx] ?? null) : null;

  return (
    <section id="gallery" aria-label="Gallery" className="section-anchor relative">
      <div className="artboard-wrap gallery-wrap">
        {/* Heading: "Gallery" ink, NO dot */}
        <h2 className="font-display gallery-heading" style={{ margin: 0, color: 'var(--ink)' }}>
          <span className="reveal-mask gallery-heading-mask">
            <span data-reveal="" className="reveal-line">
              Gallery
            </span>
          </span>
        </h2>

        {/* 4x1 desktop / 2x2 mobile Grid (no tabs, pop-in reveal 70ms stagger) */}
        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.id}
              data-reveal=""
              data-reveal-delay={String(idx * 70)}
              className="gallery-tile-pop m-0"
            >
              <button
                type="button"
                onClick={(e) => {
                  lastTriggerRef.current = e.currentTarget;
                  setLightboxIdx(idx);
                }}
                aria-label={`Open ${item.caption} in lightbox`}
                className="gallery-tile w-full block p-0 border-0 bg-transparent cursor-pointer"
              >
                <div className="gallery-tile-frame overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="eager"
                    fetchPriority="low"
                    decoding="async"
                    className="gallery-tile-img w-full h-full object-cover block"
                    style={{ objectPosition: item.objectPosition }}
                  />
                </div>
              </button>
              <figcaption
                className="gallery-tile-caption micro-label text-center"
                style={{ color: 'var(--ink)' }}
              >
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Bottom hairline */}
      <div className="artboard-wrap">
        <div data-reveal="" className="hairline-rule reveal-rule" />
      </div>

      {/* Full-screen cream paper Lightbox (limited to these 4 images) */}
      {activeLightboxItem && (
        <div
          ref={lightboxRef}
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.caption}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center p-6"
          style={{ backgroundColor: 'rgba(253, 246, 240, 0.97)' }}
        >
          <button
            ref={lightboxCloseRef}
            type="button"
            onClick={() => {
              setLightboxIdx(null);
              lastTriggerRef.current?.focus();
            }}
            aria-label="Close lightbox"
            className="absolute top-6 right-6 bg-transparent border-0 text-[#111111] cursor-pointer flex items-center justify-center"
            style={{ width: '44px', height: '44px', fontSize: '34px', lineHeight: 1 }}
          >
            ×
          </button>

          <div className="flex items-center justify-center gap-6 w-full max-w-[960px]">
            <button
              type="button"
              onClick={() =>
                setLightboxIdx((curr) =>
                  curr === null ? 0 : prevIndex(curr, GALLERY_ITEMS.length),
                )
              }
              aria-label="Previous image"
              className="bg-transparent border-0 text-[#111111] cursor-pointer flex items-center justify-center shrink-0"
              style={{ width: '48px', height: '48px', fontSize: '36px' }}
            >
              ‹
            </button>

            <div className="flex flex-col items-center max-w-[760px] w-full">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                width={activeLightboxItem.width}
                height={activeLightboxItem.height}
                className="w-full max-h-[72vh] object-contain block"
              />
              <p className="micro-label mt-5 mb-0 text-center" style={{ color: 'var(--ink)' }}>
                {activeLightboxItem.caption}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                setLightboxIdx((curr) =>
                  curr === null ? 0 : nextIndex(curr, GALLERY_ITEMS.length),
                )
              }
              aria-label="Next image"
              className="bg-transparent border-0 text-[#111111] cursor-pointer flex items-center justify-center shrink-0"
              style={{ width: '48px', height: '48px', fontSize: '36px' }}
            >
              ›
            </button>
          </div>
        </div>
      )}

      <style>{`
        .gallery-wrap {
          padding-top: calc(32 * var(--u));
          padding-bottom: calc(52 * var(--u));
          padding-left: calc(70 * var(--u));
          padding-right: calc(63 * var(--u));
        }
        .gallery-heading {
          font-weight: 500;
          font-size: calc(100 * var(--u));
          line-height: 0.95;
          letter-spacing: -0.015em;
          margin-bottom: calc(32 * var(--u)) !important;
        }
        .gallery-heading-mask {
          padding-bottom: calc(16 * var(--u));
          margin-bottom: calc(-16 * var(--u));
        }
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, calc(312 * var(--u))));
          column-gap: calc(21 * var(--u));
        }
        .gallery-tile-pop {
          opacity: 0;
          transform: translateY(calc(16 * var(--u))) scale(0.96);
          transition: opacity 650ms var(--ease), transform 650ms var(--ease);
        }
        .gallery-tile-pop.is-visible {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
        @media (prefers-reduced-motion: reduce) {
          .gallery-tile-pop {
            opacity: 1 !important;
            transform: none !important;
          }
        }
        .gallery-tile {
          transition: transform 420ms var(--ease);
        }
        .gallery-tile:hover,
        .gallery-tile:focus-visible {
          transform: translateY(calc(-6 * var(--u)));
        }
        .gallery-tile-frame {
          width: 100%;
          aspect-ratio: 6 / 5;
        }
        .gallery-tile-caption {
          margin-top: calc(14 * var(--u));
          font-size: calc(11 * var(--u));
          font-weight: 700;
        }

        @media (max-width: 819.98px) {
          .gallery-wrap {
            padding-top: calc(26 * var(--u));
            padding-bottom: calc(36 * var(--u));
            padding-inline: var(--gutter);
          }
          .gallery-heading {
            font-size: calc(52 * var(--u));
            margin-bottom: calc(20 * var(--u)) !important;
          }
          .gallery-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: calc(12 * var(--u));
          }
          .gallery-tile-frame {
            aspect-ratio: 6 / 5;
          }
          .gallery-tile-caption {
            margin-top: calc(8 * var(--u));
            font-size: calc(9 * var(--u));
          }
        }
      `}</style>
    </section>
  );
};
