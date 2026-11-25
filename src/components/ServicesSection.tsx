import React, { useEffect, useRef } from 'react';
import { PHONE_PRIMARY, SERVICE_CATEGORIES } from '../data/salonData';
import { subscribeScrollFrame } from '../hooks/useEditorialScroll';

interface ServicesSectionProps {
  reducedMotion: boolean;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ reducedMotion }) => {
  const hairTextRef = useRef<HTMLHeadingElement | null>(null);

  // Subtle background-position-x drift (±3%) on desktop scroll
  useEffect(() => {
    if (reducedMotion) return;
    return subscribeScrollFrame(({ isMobile, viewportHeight }) => {
      const el = hairTextRef.current;
      if (!el || isMobile) return;
      const rect = el.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(1, (viewportHeight - rect.top) / (viewportHeight + rect.height)),
      );
      const posX = 37 + progress * 6; // 37% .. 43% (±3% around 40%)
      el.style.backgroundPosition = `${posX.toFixed(2)}% 50%`;
    });
  }, [reducedMotion]);

  let rowCounter = 0;

  return (
    <section id="services" aria-label="Services" className="section-anchor relative">
      <div className="artboard-wrap services-wrap">
        {/* Heading: Hair-filled "Services" + burgundy circle */}
        <div className="services-heading-row flex items-baseline">
          <h2 ref={hairTextRef} className="hair-text services-heading" style={{ margin: 0 }}>
            <span className="reveal-mask">
              <span data-reveal="" className="reveal-line">
                Services
              </span>
            </span>
          </h2>
          <span aria-hidden="true" className="services-dot shrink-0" />
        </div>

        {/* Main grid: 2x2 static categories left + salon interior photo right */}
        <div className="services-body">
          <div className="services-categories">
            {SERVICE_CATEGORIES.map((category) => (
              <div key={category.title} className="services-category-block">
                <h3
                  className="font-display services-category-title"
                  style={{ margin: 0, color: 'var(--ink)' }}
                >
                  {category.title}
                </h3>
                <ul className="list-none m-0 p-0" style={{ marginTop: 'calc(16 * var(--u))' }}>
                  {category.items.map((item) => {
                    const delay = rowCounter * 40;
                    rowCounter += 1;
                    return (
                      <li
                        key={item}
                        data-reveal=""
                        data-reveal-delay={String(Math.min(delay, 360))}
                        className="service-row reveal-fade-up"
                      >
                        {item}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          {/* Right: Editorial salon interior showcase (static, non-clickable) */}
          <figure data-reveal="" className="services-interior-figure m-0 reveal-fade-up">
            <div className="services-interior-frame">
              <img
                src="/assets/services-interior.avif"
                alt="Inside Vogue-DMH Unisex Salon in Kadri, Mangaluru featuring styling chairs, mirrors, and wash stations"
                width={1672}
                height={941}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover block"
              />
            </div>
            <figcaption className="services-interior-caption flex items-center justify-between">
              <span className="micro-label" style={{ color: 'var(--ink)', opacity: 0.78 }}>
                VOGUE DMH — KADRI, MANGALURU
              </span>
              <span aria-hidden="true" className="services-interior-accent" />
            </figcaption>
          </figure>
        </div>

        {/* Bottom row: CALL TO BOOK */}
        <div className="services-footer-row flex items-center justify-end">
          <a
            href={PHONE_PRIMARY.href}
            className="micro-label services-call-link whitespace-nowrap"
          >
            CALL TO BOOK
          </a>
        </div>
      </div>

      {/* Bottom hairline at y 2280u */}
      <div className="artboard-wrap">
        <div data-reveal="" className="hairline-rule reveal-rule" />
      </div>

      <style>{`
        .services-wrap {
          padding-top: calc(15 * var(--u));
          padding-bottom: calc(40 * var(--u));
          padding-left: calc(80 * var(--u));
          padding-right: calc(53 * var(--u));
        }
        .services-heading-row {
          margin-bottom: calc(28 * var(--u));
        }
        .services-heading {
          font-size: calc(205 * var(--u));
        }
        .services-dot {
          width: calc(42 * var(--u));
          height: calc(42 * var(--u));
          border-radius: 50%;
          background-color: var(--burgundy);
          margin-left: calc(6 * var(--u));
          transform: translateY(calc(-12 * var(--u)));
          display: inline-block;
        }
        .services-body {
          display: grid;
          grid-template-columns: 1fr calc(620 * var(--u));
          gap: calc(44 * var(--u));
          align-items: center;
        }
        .services-categories {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          column-gap: calc(40 * var(--u));
          row-gap: calc(40 * var(--u));
          padding-top: calc(8 * var(--u));
        }
        .services-category-title {
          font-weight: 500;
          font-size: calc(40 * var(--u));
          line-height: 1.05;
          white-space: nowrap;
        }
        .services-interior-figure {
          width: 100%;
          justify-self: end;
        }
        .services-interior-frame {
          width: 100%;
          aspect-ratio: 1672 / 941;
          overflow: hidden;
          border: 1px solid rgba(93, 6, 22, 0.18);
          background-color: var(--paper);
        }
        .services-interior-caption {
          margin-top: calc(14 * var(--u));
          gap: calc(16 * var(--u));
        }
        .services-interior-accent {
          flex: 1;
          height: 1px;
          background-color: var(--rule);
        }
        .services-footer-row {
          margin-top: calc(36 * var(--u));
          padding-right: 0;
        }
        .services-call-link {
          color: var(--burgundy);
          text-decoration: underline;
          text-decoration-thickness: calc(2 * var(--u));
          text-underline-offset: calc(6 * var(--u));
          text-decoration-color: var(--burgundy);
          display: inline-flex;
          align-items: center;
          min-height: 44px;
        }

        @media (max-width: 1099.98px) and (min-width: 820px) {
          .services-wrap {
            padding-inline: var(--gutter);
          }
          .services-body {
            grid-template-columns: 1fr;
            gap: calc(36 * var(--u));
          }
          .services-categories {
            grid-template-columns: repeat(2, 1fr);
          }
          .services-interior-figure {
            max-width: calc(820 * var(--u));
            justify-self: start;
          }
        }

        @media (max-width: 819.98px) {
          .services-wrap {
            padding-top: calc(24 * var(--u));
            padding-bottom: calc(28 * var(--u));
            padding-inline: var(--gutter);
          }
          .services-heading-row {
            margin-bottom: calc(20 * var(--u));
          }
          .services-heading {
            font-size: calc(88 * var(--u));
          }
          .services-dot {
            width: calc(16 * var(--u));
            height: calc(16 * var(--u));
            margin-left: calc(3 * var(--u));
            transform: translateY(calc(-4 * var(--u)));
          }
          .services-body {
            grid-template-columns: 1fr;
            gap: calc(24 * var(--u));
          }
          .services-interior-figure {
            order: -1;
          }
          .services-categories {
            grid-template-columns: 1fr;
            row-gap: calc(24 * var(--u));
            padding-top: 0;
          }
          .services-category-title {
            font-size: calc(28 * var(--u));
            white-space: normal;
          }
          .services-interior-caption {
            margin-top: calc(10 * var(--u));
          }
          .services-footer-row {
            margin-top: calc(24 * var(--u));
            padding-right: 0;
          }
        }
      `}</style>
    </section>
  );
};
