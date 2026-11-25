import React from 'react';
import { BRANCHES, HOURS_LINES, INSTAGRAM } from '../config/site';
import {
  INSTAGRAM_URL,
  LOCATIONS,
  PHONE_PRIMARY,
  PHONE_SECONDARY,
} from '../data/salonData';
import { BranchCallButton } from './BranchCallButton';

export const FooterSection: React.FC = () => {
  return (
    <footer
      id="contact"
      aria-label="Book your visit"
      className="section-anchor relative overflow-hidden"
    >
      <div className="artboard-wrap footer-wrap relative" style={{ zIndex: 1 }}>
        {/* Heading: "Book your visit." with plain INK full stop */}
        <h2 className="font-display footer-heading" style={{ margin: 0, color: 'var(--ink)' }}>
          Book your visit.
        </h2>

        {/* 4-column editorial grid */}
        <div className="footer-grid">
          {/* Column 1: 2 ADDRESSES WITH 2 GET DIRECTIONS LINKS */}
          <div className="footer-col footer-col-address">
            <h3 className="micro-label footer-col-label" style={{ color: 'var(--ink)' }}>
              ADDRESS
            </h3>
            <div className="footer-addresses-grid">
              {LOCATIONS.map((loc) => (
                <div key={loc.id} className="footer-address-item">
                  <p className="micro-label footer-branch-label" style={{ color: 'var(--muted)' }}>
                    {loc.branch}
                  </p>
                  <address className="not-italic footer-body-text">
                    {loc.lines.map((line, i) => (
                      <React.Fragment key={line}>
                        {line}
                        {i < loc.lines.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </address>
                  <a
                    href={loc.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Get directions to ${loc.branch} salon`}
                    className="micro-label footer-directions-link"
                  >
                    GET DIRECTIONS
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div aria-hidden="true" className="footer-v-divider" />
          <div aria-hidden="true" className="footer-h-divider" />

          {/* Column 2: PHONE (branch-labeled tappable tel: links) */}
          <div className="footer-col">
            <h3 className="micro-label footer-col-label" style={{ color: 'var(--ink)' }}>
              PHONE
            </h3>
            <div className="footer-phones-list">
              <div className="footer-phone-group">
                <p className="micro-label footer-branch-label" style={{ color: 'var(--muted)' }}>
                  {BRANCHES[0].name}
                </p>
                <a
                  href={PHONE_PRIMARY.href}
                  className="font-display footer-phone-link no-underline"
                  style={{ color: 'var(--ink)' }}
                >
                  {PHONE_PRIMARY.display}
                </a>
              </div>
              <div className="footer-phone-group">
                <p className="micro-label footer-branch-label" style={{ color: 'var(--muted)' }}>
                  {BRANCHES[1].name}
                </p>
                <a
                  href={PHONE_SECONDARY.href}
                  className="font-display footer-phone-link no-underline"
                  style={{ color: 'var(--ink)' }}
                >
                  {PHONE_SECONDARY.display}
                </a>
              </div>
            </div>
            {/* Mobile outlined burgundy CALL NOW button */}
            <div className="footer-mobile-call-slot">
              <BranchCallButton
                label="CALL NOW"
                variant="footer-outline"
                direction="down"
              />
            </div>
          </div>

          <div aria-hidden="true" className="footer-v-divider" />
          <div aria-hidden="true" className="footer-h-divider" />

          {/* Column 3: HOURS */}
          <div className="footer-col">
            <h3 className="micro-label footer-col-label" style={{ color: 'var(--ink)' }}>
              HOURS
            </h3>
            <p className="footer-body-text" style={{ margin: 0 }}>
              {HOURS_LINES.map((line, i) => (
                <React.Fragment key={line}>
                  {line}
                  {i < HOURS_LINES.length - 1 && <br />}
                </React.Fragment>
              ))}
            </p>
          </div>

          <div aria-hidden="true" className="footer-v-divider" />
          <div aria-hidden="true" className="footer-h-divider" />

          {/* Column 4: INSTAGRAM */}
          <div className="footer-col">
            <h3 className="micro-label footer-col-label" style={{ color: 'var(--ink)' }}>
              INSTAGRAM
            </h3>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-body-text no-underline hover:underline"
              style={{ color: 'var(--ink)', textUnderlineOffset: '4px' }}
            >
              {INSTAGRAM.handle}
            </a>
          </div>
        </div>
      </div>

      {/* Decorative bottom burgundy silk ribbon */}
      <div
        aria-hidden="true"
        className="footer-ribbon-art pointer-events-none select-none"
        style={{ zIndex: 0 }}
      >
        <img
          src="/assets/footer-ribbon.avif"
          alt=""
          width={2172}
          height={224}
          loading="lazy"
          decoding="async"
          className="footer-ribbon-img block"
        />
      </div>

      <style>{`
        .footer-wrap {
          padding-top: calc(24 * var(--u));
          padding-bottom: calc(210 * var(--u));
          padding-inline: var(--gutter);
        }
        .footer-heading {
          font-weight: 500;
          font-size: calc(80 * var(--u));
          line-height: 0.95;
          letter-spacing: -0.015em;
          margin-bottom: calc(46 * var(--u)) !important;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 3.05fr 1px 1.4fr 1px 1.3fr 1px 1.15fr;
          align-items: start;
        }
        .footer-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding-inline: calc(28 * var(--u));
        }
        .footer-col:first-child {
          padding-left: 0;
        }
        .footer-col:last-child {
          padding-right: calc(40 * var(--u));
        }
        .footer-col-label {
          margin: 0 0 calc(14 * var(--u)) 0;
        }
        .footer-addresses-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          column-gap: calc(24 * var(--u));
          row-gap: calc(20 * var(--u));
          width: 100%;
          align-items: start;
        }
        .footer-address-item {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          height: 100%;
        }
        .footer-branch-label {
          margin: 0 0 calc(6 * var(--u)) 0;
          font-size: calc(10 * var(--u));
          letter-spacing: 0.18em;
        }
        .footer-body-text {
          font-family: var(--sans);
          font-weight: 400;
          font-size: calc(16 * var(--u));
          line-height: 1.5;
          color: var(--ink);
          display: block;
        }
        .footer-directions-link {
          display: inline-flex;
          align-items: center;
          margin-top: auto;
          padding-top: calc(12 * var(--u));
          color: var(--burgundy);
          text-decoration: underline;
          text-decoration-thickness: calc(2 * var(--u));
          text-underline-offset: calc(6 * var(--u));
          text-decoration-color: var(--burgundy);
          min-height: 36px;
        }
        .footer-phones-list {
          display: flex;
          flex-direction: column;
          gap: calc(20 * var(--u));
        }
        .footer-phone-group {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        .footer-phone-link {
          font-weight: 400;
          font-size: calc(24 * var(--u));
          line-height: 1.2;
          letter-spacing: 0;
          font-variant-numeric: lining-nums tabular-nums;
          font-feature-settings: "lnum" 1, "tnum" 1, "kern" 1;
          white-space: nowrap;
        }
        .footer-v-divider {
          display: block;
          width: 1px;
          height: calc(156 * var(--u));
          background-color: var(--burgundy);
          opacity: 0.72;
          align-self: center;
        }
        .footer-h-divider {
          display: none;
        }
        .footer-mobile-call-slot {
          display: none;
        }
        .footer-ribbon-art {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100%;
        }
        .footer-ribbon-img {
          width: 100%;
          height: auto;
          display: block;
        }

        @media (max-width: 1099.98px) and (min-width: 820px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: calc(36 * var(--u));
          }
          .footer-col-address {
            grid-column: 1 / -1;
          }
          .footer-v-divider {
            display: none;
          }
          .footer-col,
          .footer-col:last-child {
            padding-inline: 0;
          }
        }

        @media (max-width: 819.98px) {
          .footer-wrap {
            padding-top: calc(26 * var(--u));
            padding-bottom: calc(122 * var(--u));
          }
          .footer-heading {
            font-size: calc(44 * var(--u));
            margin-bottom: calc(24 * var(--u)) !important;
          }
          .footer-grid {
            grid-template-columns: 1fr;
          }
          .footer-col,
          .footer-col:last-child {
            padding-inline: 0;
          }
          .footer-addresses-grid {
            grid-template-columns: 1fr;
            row-gap: calc(22 * var(--u));
          }
          .footer-branch-label {
            font-size: calc(10 * var(--u));
            margin-bottom: calc(4 * var(--u));
          }
          .footer-v-divider {
            display: none;
          }
          .footer-h-divider {
            display: block;
            width: 100%;
            height: 1px;
            background-color: var(--rule);
            margin-block: calc(22 * var(--u));
          }
          .footer-body-text {
            font-size: calc(16 * var(--u));
          }
          .footer-phone-link {
            font-size: calc(20 * var(--u));
          }
          .footer-directions-link {
            min-height: 44px;
            padding-top: calc(8 * var(--u));
          }
          .footer-ribbon-img {
            width: 100%;
            height: calc(78 * var(--u));
            object-fit: cover;
            object-position: center bottom;
          }
        }

        @media (max-width: 768px) {
          .footer-mobile-call-slot {
            display: block;
            margin-top: calc(18 * var(--u));
            width: 100%;
          }
        }
      `}</style>
    </footer>
  );
};
