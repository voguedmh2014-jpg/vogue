import React from 'react';

export const TaglineAndBand: React.FC = () => {
  return (
    <>
      {/* 3. TAGLINE SECTION (Centred text-only statement) */}
      <section aria-label="Editorial philosophy" className="w-full relative">
        <div className="artboard-wrap tagline">
          <h2 className="tagline__heading">
            <span className="reveal-mask tagline__mask">
              <span data-reveal="" className="reveal-line">
                The art of
              </span>
            </span>
            <span className="reveal-mask tagline__mask tagline__mask--bottom">
              <span data-reveal="" data-reveal-delay="110" className="reveal-line">
                refined beauty
              </span>
            </span>
          </h2>

          <div
            data-reveal=""
            className="tagline__rule reveal-rule"
            aria-hidden="true"
          />

          <p
            data-reveal=""
            data-reveal-delay="310"
            className="tagline__lead reveal-fade-up"
          >
            Precision in hair, skin and grooming for a timeless look.
          </p>
        </div>
      </section>

      {/* 4. BURGUNDY BAND */}
      <section
        aria-label="Heritage standard"
        className="w-full"
        style={{ backgroundColor: 'var(--burgundy)' }}
      >
        <div className="band-inner">
          <div data-reveal="" className="band-line reveal-rule" aria-hidden="true" />
          <p
            data-reveal=""
            className="font-display band-text reveal-fade-up"
            style={{ color: 'var(--cream-on-burgundy)', margin: 0 }}
          >
            14 years. One standard.
          </p>
          <div data-reveal="" className="band-line band-line-right reveal-rule" aria-hidden="true" />
        </div>
      </section>

      <style>{`
        .tagline {
          display: grid;
          justify-items: center;
          text-align: center;
          padding: calc(88 * var(--u)) 5vw calc(96 * var(--u));
        }
        .tagline__heading {
          margin: 0;
          padding-bottom: 0.1em;
          font-family: var(--display);
          font-style: italic;
          font-weight: 600;
          font-variation-settings: "opsz" 48;
          letter-spacing: 0;
          font-size: calc(124 * var(--u));
          line-height: 0.95;
          color: var(--ink);
        }
        .tagline__mask {
          padding-inline: 0.14em;
          margin-inline: -0.14em;
          padding-top: 0.08em;
          margin-top: -0.08em;
          padding-bottom: 0.28em;
          margin-bottom: -0.28em;
        }
        .tagline__mask--bottom {
          padding-bottom: 0.28em;
          margin-bottom: -0.18em;
        }
        .tagline__rule {
          width: calc(96 * var(--u));
          height: calc(3 * var(--u));
          min-height: 3px;
          background-color: var(--burgundy);
          margin-top: calc(36 * var(--u));
          margin-bottom: calc(26 * var(--u));
          transform-origin: center center;
        }
        .tagline__lead {
          margin: 0;
          font-family: var(--sans);
          font-weight: 500;
          font-size: calc(22 * var(--u));
          line-height: 1.5;
          letter-spacing: 0.02em;
          color: var(--ink);
          max-width: calc(460 * var(--u));
          text-wrap: balance;
        }

        @media (max-width: 819.98px) {
          .tagline {
            padding: calc(52 * var(--u)) 5vw calc(60 * var(--u));
          }
          .tagline__heading {
            font-size: calc(46 * var(--u));
          }
          .tagline__rule {
            width: calc(56 * var(--u));
            margin-top: calc(28 * var(--u));
            margin-bottom: calc(20 * var(--u));
          }
          .tagline__lead {
            font-size: calc(17 * var(--u));
            max-width: calc(300 * var(--u));
          }
        }

        .band-inner {
          height: calc(84 * var(--u));
          display: flex;
          align-items: center;
          justify-content: center;
          padding-inline: calc(100 * var(--u));
          gap: calc(100 * var(--u));
        }
        .band-line {
          flex: 1;
          height: 1px;
          background-color: rgba(253, 246, 240, 0.72);
          transform-origin: right center;
        }
        .band-line-right {
          transform-origin: left center;
        }
        .band-text {
          font-style: italic;
          font-weight: 500;
          font-size: calc(44 * var(--u));
          line-height: 1;
          white-space: nowrap;
        }

        @media (max-width: 819.98px) {
          .band-inner {
            height: calc(48 * var(--u));
            padding-inline: calc(20 * var(--u));
            gap: calc(20 * var(--u));
          }
          .band-text {
            font-size: calc(22 * var(--u));
          }
        }
      `}</style>
    </>
  );
};


