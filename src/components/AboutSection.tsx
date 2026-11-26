import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ABOUT_PARAGRAPHS, ABOUT_STATS } from '../data/salonData';
import { subscribeScrollFrame } from '../hooks/useEditorialScroll';
import { computeWordAlpha, computeWordFillProgress, formatStatValue } from '../utils/salonLogic';
import { whenImageReady } from '../utils/imageReady';

interface AboutSectionProps {
  reducedMotion: boolean;
}

const FINAL_STAT_STRINGS = ABOUT_STATS.map((s) => formatStatValue(s.target, s.decimals));

export const AboutSection: React.FC<AboutSectionProps> = ({ reducedMotion }) => {
  const copyBlockRef = useRef<HTMLDivElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);
  const photoWrapRef = useRef<HTMLDivElement | null>(null);

  const [wordProgress, setWordProgress] = useState<number>(() => (reducedMotion ? 1 : 0));
  // Render exact final values in the initial HTML so stats never render empty or stuck at 0
  const [statDisplay, setStatDisplay] = useState<string[]>(() => FINAL_STAT_STRINGS);
  const [photoRevealed, setPhotoRevealed] = useState<boolean>(() => reducedMotion);
  const statsTriggeredRef = useRef(false);

  // Tokenize paragraphs into individual words for smooth scroll-driven ink fill
  const paragraphsWords = useMemo(() => {
    let runningIdx = 0;
    const mapped = ABOUT_PARAGRAPHS.map((paragraph) =>
      paragraph.split(' ').map((word) => {
        const idx = runningIdx;
        runningIdx += 1;
        return { word, idx };
      }),
    );
    return { mapped, totalWords: runningIdx };
  }, []);

  // Scroll-driven word fill
  useEffect(() => {
    if (reducedMotion) {
      setWordProgress(1);
      return;
    }

    return subscribeScrollFrame(({ viewportHeight }) => {
      const el = copyBlockRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const progress = computeWordFillProgress(rect.top, rect.height, viewportHeight);
      setWordProgress(progress);
    });
  }, [reducedMotion]);

  // Photo reveal observer on unclipped outer wrapper, with a time-based failsafe
  useEffect(() => {
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      setPhotoRevealed(true);
      return;
    }

    const el = photoWrapRef.current;
    if (!el) {
      setPhotoRevealed(true);
      return;
    }

    let revealed = false;
    let interval: number | null = null;
    let revealAllTimer: number | null = null;
    let hasScrolled = false;

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      setPhotoRevealed(true);
      if (interval !== null) {
        window.clearInterval(interval);
        interval = null;
      }
      if (revealAllTimer !== null) {
        window.clearTimeout(revealAllTimer);
        revealAllTimer = null;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          void whenImageReady(el.querySelector('img')).then(reveal);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);

    const checkFailsafe = (aboveFoldOnly = false) => {
      const vh = window.innerHeight;
      // Strict at page top so the first frame is unchanged; +25% only after scrolling.
      const limit = aboveFoldOnly || hasScrolled ? vh * 1.25 : vh;
      const rect = el.getBoundingClientRect();
      const inRange = aboveFoldOnly ? rect.top <= vh : rect.top <= limit && rect.bottom >= 0;
      if (inRange) reveal();
    };

    const onScroll = () => {
      hasScrolled = true;
      checkFailsafe();
    };
    const onPassive = () => checkFailsafe();

    interval = window.setInterval(checkFailsafe, 500);
    revealAllTimer = window.setTimeout(() => checkFailsafe(true), 4000);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onPassive, { passive: true });
    document.addEventListener('visibilitychange', onPassive);
    window.addEventListener('pageshow', onPassive);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onPassive);
      document.removeEventListener('visibilitychange', onPassive);
      window.removeEventListener('pageshow', onPassive);
      if (interval !== null) window.clearInterval(interval);
      if (revealAllTimer !== null) window.clearTimeout(revealAllTimer);
    };
  }, [reducedMotion]);

  // Stat counters: final values in HTML; animate 0 -> target only after threshold 0.3 fires
  useEffect(() => {
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      setStatDisplay(FINAL_STAT_STRINGS);
      return;
    }

    const el = statsRef.current;
    if (!el) {
      setStatDisplay(FINAL_STAT_STRINGS);
      return;
    }

    let raf = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) && !statsTriggeredRef.current) {
          statsTriggeredRef.current = true;
          observer.disconnect();

          const durationMs = 1400;
          const startTime = performance.now();
          setStatDisplay(ABOUT_STATS.map((s) => formatStatValue(0, s.decimals)));

          const step = (now: number) => {
            const t = Math.min(1, (now - startTime) / durationMs);
            const eased = 1 - Math.pow(1 - t, 3);
            setStatDisplay(ABOUT_STATS.map((s) => formatStatValue(s.target * eased, s.decimals)));
            if (t < 1) {
              raf = window.requestAnimationFrame(step);
            } else {
              setStatDisplay(FINAL_STAT_STRINGS);
            }
          };

          raf = window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  return (
    <section id="about" aria-label="About Vogue-DMH" className="section-anchor relative">
      <div className="artboard-wrap about__wrap">
        <div className="about__row">
          {/* LEFT COLUMN */}
          <div className="about__text">
            <div className="about__top">
              <h2 className="about__heading">
                <span className="reveal-mask about__heading-mask">
                  <span data-reveal="" className="reveal-line">
                    Listen first,
                    <br />
                    then cut
                    <span aria-hidden="true" className="about__dot" />
                  </span>
                </span>
              </h2>

              <div ref={copyBlockRef} className="about__copy">
                {paragraphsWords.mapped.map((words, pIdx) => (
                  <p
                    key={pIdx}
                    className="about__paragraph"
                    style={{
                      marginTop: pIdx === 0 ? 0 : 'calc(22 * var(--u))',
                      marginBottom: 0,
                    }}
                  >
                    {words.map(({ word, idx }, wIdx) => {
                      const alpha = computeWordAlpha(idx, paragraphsWords.totalWords, wordProgress);
                      return (
                        <React.Fragment key={idx}>
                          <span
                            style={{
                              color: `rgba(17, 17, 17, ${alpha.toFixed(3)})`,
                              transition: 'color 80ms linear',
                            }}
                          >
                            {word}
                          </span>
                          {wIdx < words.length - 1 ? ' ' : ''}
                        </React.Fragment>
                      );
                    })}
                  </p>
                ))}
              </div>
            </div>

            {/* Stats row pinned to bottom of left column */}
            <div ref={statsRef} className="about__stats">
              {ABOUT_STATS.map((stat, idx) => (
                <div key={stat.label} className="about__stat-cell">
                  <div className="about__stat-num">{statDisplay[idx]}</div>
                  <div className="micro-label about__stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: Editorial stylist portrait */}
          <div ref={photoWrapRef} className="about__photo-wrap">
            <div className={`about__photo-clip${photoRevealed ? ' is-visible' : ''}`}>
              <img
                src="/assets/about-portrait.avif"
                alt="Smiling male stylist standing behind a smiling woman with glossy wavy brown hair in a salon chair"
                width={960}
                height={1010}
                loading="eager"
                fetchPriority="low"
                decoding="async"
                className="about__photo-img"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom hairline before Gallery */}
      <div className="artboard-wrap">
        <div data-reveal="" className="hairline-rule reveal-rule" />
      </div>

      <style>{`
        .about__wrap {
          padding-inline: calc(67 * var(--u));
        }
        .about__row {
          display: grid;
          grid-template-columns: 1fr calc(565 * var(--u));
          column-gap: calc(70 * var(--u));
          align-items: stretch;
          padding-top: calc(35 * var(--u));
          padding-bottom: calc(35 * var(--u));
        }
        .about__text {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding-left: calc(7 * var(--u));
        }
        .about__heading {
          margin: 0;
          color: var(--ink);
          font-family: var(--vogue-display);
          font-weight: 600;
          font-size: calc(108 * var(--u));
          line-height: 0.95;
          letter-spacing: -0.015em;
          font-variation-settings: "opsz" 96;
        }
        .about__heading-mask {
          padding-bottom: calc(8 * var(--u));
          margin-bottom: calc(-8 * var(--u));
        }
        .about__dot {
          display: inline-block;
          width: calc(26 * var(--u));
          height: calc(26 * var(--u));
          border-radius: 50%;
          background-color: var(--burgundy);
          margin-left: calc(10 * var(--u));
          vertical-align: baseline;
        }
        .about__copy {
          margin-top: calc(40 * var(--u));
          max-width: calc(555 * var(--u));
        }
        .about__paragraph {
          font-family: var(--sans);
          font-weight: 400;
          font-size: calc(20 * var(--u));
          line-height: 1.45;
          color: var(--ink);
        }
        .about__stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          width: 100%;
          max-width: calc(650 * var(--u));
          align-items: center;
        }
        .about__stat-cell {
          position: relative;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: calc(60 * var(--u));
        }
        .about__stat-cell + .about__stat-cell::before {
          content: "";
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 1px;
          height: calc(60 * var(--u));
          background-color: var(--burgundy);
          opacity: 0.72;
        }
        .about__stat-num {
          font-family: var(--vogue-display);
          font-weight: 400;
          font-size: calc(72 * var(--u));
          line-height: 0.95;
          color: var(--ink);
          font-variation-settings: "opsz" 48;
          font-variant-numeric: tabular-nums;
          min-width: calc(116 * var(--u));
        }
        .about__stat-label {
          font-size: calc(11 * var(--u));
          margin-top: calc(8 * var(--u));
          color: var(--ink);
        }
        .about__photo-wrap {
          width: calc(565 * var(--u));
          height: calc(594 * var(--u));
          overflow: hidden;
        }
        .about__photo-clip {
          width: 100%;
          height: 100%;
          clip-path: inset(0 100% 0 0);
          transition: clip-path 1100ms var(--ease);
        }
        .about__photo-clip.is-visible {
          clip-path: inset(0 0 0 0);
        }
        .about__photo-img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: 50% 30%;
          border-radius: 0;
          border: none;
          box-shadow: none;
          transform: scale(1.15);
          transition: transform 1100ms var(--ease);
        }
        .about__photo-clip.is-visible .about__photo-img {
          transform: scale(1);
        }

        @media (prefers-reduced-motion: reduce) {
          .about__photo-clip,
          .about__photo-img {
            transition-duration: 0.01ms !important;
            clip-path: inset(0 0 0 0) !important;
            transform: none !important;
          }
        }

        @media (max-width: 1099.98px) and (min-width: 820px) {
          .about__wrap {
            padding-inline: var(--gutter);
          }
          .about__row {
            grid-template-columns: 1fr calc(460 * var(--u));
            column-gap: calc(40 * var(--u));
          }
          .about__text {
            padding-left: 0;
          }
          .about__heading {
            font-size: calc(84 * var(--u));
          }
          .about__photo-wrap {
            width: calc(460 * var(--u));
            height: calc(520 * var(--u));
          }
        }

        @media (max-width: 819.98px) {
          .about__wrap {
            padding-inline: var(--gutter);
          }
          .about__row {
            display: flex;
            flex-direction: column;
            gap: calc(28 * var(--u));
            padding-top: calc(28 * var(--u));
            padding-bottom: calc(32 * var(--u));
          }
          .about__text,
          .about__top {
            display: contents;
          }
          .about__heading {
            order: 1;
            font-size: calc(58 * var(--u));
          }
          .about__dot {
            width: calc(15 * var(--u));
            height: calc(15 * var(--u));
            margin-left: calc(6 * var(--u));
          }
          .about__photo-wrap {
            order: 2;
            width: calc(350 * var(--u));
            height: calc(330 * var(--u));
          }
          .about__copy {
            order: 3;
            margin-top: 0;
            max-width: 100%;
          }
          .about__paragraph {
            font-size: calc(16 * var(--u));
            line-height: 1.6;
          }
          .about__stats {
            order: 4;
            max-width: 100%;
          }
          .about__stat-cell {
            min-height: calc(44 * var(--u));
          }
          .about__stat-cell + .about__stat-cell::before {
            height: calc(44 * var(--u));
          }
          .about__stat-num {
            font-size: calc(44 * var(--u));
            min-width: calc(68 * var(--u));
          }
          .about__stat-label {
            font-size: calc(10 * var(--u));
          }
        }
      `}</style>
    </section>
  );
};
