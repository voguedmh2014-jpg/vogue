import React, { useCallback, useEffect, useRef, useState } from 'react';
import { REVIEWS } from '../data/salonData';
import { nextIndex, prevIndex } from '../utils/salonLogic';

interface ReviewsSectionProps {
  reducedMotion: boolean;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ reducedMotion }) => {
  const [index, setIndex] = useState(0);
  const [fading, setFading] = useState(false);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const transitionTimer = useRef<number | null>(null);

  const goTo = useCallback(
    (targetIdx: number) => {
      if (targetIdx === index) return;
      if (reducedMotion) {
        setIndex(targetIdx);
        return;
      }
      if (transitionTimer.current) {
        window.clearTimeout(transitionTimer.current);
      }
      setFading(true);
      transitionTimer.current = window.setTimeout(() => {
        setIndex(targetIdx);
        setFading(false);
      }, 280);
    },
    [index, reducedMotion],
  );

  const goNext = useCallback(() => {
    goTo(nextIndex(index, REVIEWS.length));
  }, [goTo, index]);

  const goPrev = useCallback(() => {
    goTo(prevIndex(index, REVIEWS.length));
  }, [goTo, index]);

  // 6s auto-advance, paused on hover/touch/focus or reduced-motion
  useEffect(() => {
    if (paused || reducedMotion) return;
    const id = window.setInterval(goNext, 6000);
    return () => window.clearInterval(id);
  }, [goNext, paused, reducedMotion]);

  // Clear any pending cross-fade when the section unmounts.
  useEffect(() => {
    return () => {
      if (transitionTimer.current) {
        window.clearTimeout(transitionTimer.current);
        transitionTimer.current = null;
      }
    };
  }, []);

  const current = REVIEWS[index];

  return (
    <section
      aria-label="Client Reviews"
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
      onTouchStart={(e) => {
        setPaused(true);
        touchStartX.current = e.changedTouches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const endX = e.changedTouches[0]?.clientX ?? null;
        if (touchStartX.current !== null && endX !== null) {
          const dx = endX - touchStartX.current;
          if (dx > 40) goPrev();
          if (dx < -40) goNext();
        }
        touchStartX.current = null;
        setPaused(false);
      }}
    >
      <div className="artboard-wrap reviews-wrap">
        <p className="micro-label text-center" style={{ margin: 0, color: 'var(--ink)' }}>
          GOOGLE REVIEWS · 4.5 RATING
        </p>

        <div className="reviews-stage relative flex items-center justify-center" aria-live="off">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous review"
            className="review-arrow review-arrow-prev bg-transparent border-0 cursor-pointer flex items-center justify-center"
          >
            <svg aria-hidden="true" viewBox="0 0 20 38" className="review-arrow-svg" fill="none">
              <path
                d="M16 3 L4 19 L16 35"
                stroke="var(--burgundy)"
                strokeWidth="1.5"
                strokeLinecap="square"
              />
            </svg>
          </button>

          <blockquote
            className="reviews-quote font-display text-center m-0"
            style={{
              opacity: fading ? 0 : 1,
              transition: 'opacity 600ms var(--ease)',
              color: 'var(--ink)',
            }}
          >
            {current.quote}
          </blockquote>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next review"
            className="review-arrow review-arrow-next bg-transparent border-0 cursor-pointer flex items-center justify-center"
          >
            <svg aria-hidden="true" viewBox="0 0 20 38" className="review-arrow-svg" fill="none">
              <path
                d="M4 3 L16 19 L4 35"
                stroke="var(--burgundy)"
                strokeWidth="1.5"
                strokeLinecap="square"
              />
            </svg>
          </button>
        </div>

        <p
          className="micro-label text-center reviews-author"
          style={{
            margin: 0,
            color: 'var(--ink)',
            opacity: fading ? 0 : 1,
            transition: 'opacity 600ms var(--ease)',
          }}
        >
          {current.author}
        </p>

        <div
          className="reviews-dots flex items-center justify-center"
          role="tablist"
          aria-label="Select review"
        >
          {REVIEWS.map((rev, i) => {
            const active = i === index;
            return (
              <button
                key={rev.author}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Review ${i + 1} of ${REVIEWS.length} by ${rev.author}`}
                onClick={() => goTo(i)}
                className="review-dot-btn bg-transparent border-0 p-0 cursor-pointer flex items-center justify-center"
              >
                <span
                  aria-hidden="true"
                  className="review-dot"
                  style={{
                    backgroundColor: 'var(--burgundy)',
                    opacity: active ? 1 : 0.3,
                  }}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom hairline at y 4011u */}
      <div className="artboard-wrap">
        <div data-reveal="" className="hairline-rule reveal-rule" />
      </div>

      <style>{`
        .reviews-wrap {
          padding-top: calc(36 * var(--u));
          padding-bottom: calc(34 * var(--u));
          padding-inline: var(--gutter);
        }
        .reviews-stage {
          margin-top: calc(22 * var(--u));
          min-height: calc(150 * var(--u));
        }
        .reviews-quote {
          font-style: italic;
          font-weight: 600;
          font-variation-settings: "opsz" 48;
          font-size: calc(78 * var(--u));
          line-height: 0.95;
          letter-spacing: 0;
          max-width: calc(960 * var(--u));
        }
        .review-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          min-width: 44px;
          min-height: 44px;
          padding: 0;
          transition: transform 240ms var(--ease);
        }
        .review-arrow-prev {
          left: calc(86 * var(--u));
        }
        .review-arrow-next {
          right: calc(86 * var(--u));
        }
        .review-arrow-prev:hover {
          transform: translateY(-50%) translateX(calc(-4 * var(--u)));
        }
        .review-arrow-next:hover {
          transform: translateY(-50%) translateX(calc(4 * var(--u)));
        }
        .review-arrow-svg {
          width: calc(18 * var(--u));
          height: calc(36 * var(--u));
        }
        .reviews-author {
          margin-top: calc(18 * var(--u)) !important;
        }
        .reviews-dots {
          margin-top: calc(14 * var(--u));
          gap: calc(6 * var(--u));
        }
        .review-dot-btn {
          width: 24px;
          height: 24px;
        }
        .review-dot {
          width: calc(10 * var(--u));
          height: calc(10 * var(--u));
          border-radius: 50%;
          display: block;
          transition: opacity 250ms var(--ease);
        }

        @media (max-width: 819.98px) {
          .reviews-wrap {
            padding-top: calc(28 * var(--u));
            padding-bottom: calc(28 * var(--u));
          }
          .reviews-stage {
            margin-top: calc(18 * var(--u));
            min-height: calc(120 * var(--u));
            padding-inline: calc(34 * var(--u));
          }
          .reviews-quote {
            font-size: calc(34 * var(--u));
            line-height: 1.05;
          }
          .review-arrow-prev {
            left: calc(-8 * var(--u));
          }
          .review-arrow-next {
            right: calc(-8 * var(--u));
          }
          .review-arrow-svg {
            width: calc(14 * var(--u));
            height: calc(28 * var(--u));
          }
          .review-dot {
            width: calc(8 * var(--u));
            height: calc(8 * var(--u));
          }
        }
      `}</style>
    </section>
  );
};
