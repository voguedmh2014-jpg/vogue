import React, { useEffect, useRef, useState } from 'react';
import { subscribeScrollFrame } from '../hooks/useEditorialScroll';

interface HeroSectionProps {
  reducedMotion: boolean;
}

const VOGUE_LETTERS = ['V', 'O', 'G', 'U', 'E'] as const;
const DEFAULT_SLICES: Array<[number, number]> = [
  [0, 250],
  [250, 275],
  [525, 275],
  [800, 250],
  [1050, 220],
];

export const HeroSection: React.FC<HeroSectionProps> = ({ reducedMotion }) => {
  const lettersRef = useRef<Array<SVGGElement | null>>([]);
  const measureTextRef = useRef<SVGTextElement | null>(null);
  const dotRef = useRef<HTMLSpanElement | null>(null);
  const ribbonRef = useRef<HTMLDivElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const scrollPromptRef = useRef<HTMLDivElement | null>(null);

  const [slices, setSlices] = useState<Array<[number, number]>>(DEFAULT_SLICES);

  // Measure glyph horizontal slices once fonts settle so per-letter rise never clips serifs
  useEffect(() => {
    const computeSlices = () => {
      const textEl = measureTextRef.current;
      if (!textEl || typeof textEl.getExtentOfChar !== 'function') return;
      try {
        const next: Array<[number, number]> = [];
        for (let i = 0; i < VOGUE_LETTERS.length; i += 1) {
          const box = textEl.getExtentOfChar(i);
          const nextBox = i < VOGUE_LETTERS.length - 1 ? textEl.getExtentOfChar(i + 1) : null;
          const prevBox = i > 0 ? textEl.getExtentOfChar(i - 1) : null;
          const left = prevBox ? (prevBox.x + prevBox.width + box.x) / 2 : -12;
          const right = nextBox ? (box.x + box.width + nextBox.x) / 2 : 1272;
          next.push([left, Math.max(10, right - left)]);
        }
        setSlices(next);
      } catch {
        // Fallback to default slices
      }
    };

    computeSlices();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(computeSlices).catch(() => {});
    }
  }, []);

  // One-time load choreography via Web Animations API
  useEffect(() => {
    if (reducedMotion) return;

    const ease = 'cubic-bezier(0.2, 0.7, 0.2, 1)';
    const animations: Animation[] = [];

    lettersRef.current.forEach((el, idx) => {
      if (!el) return;
      animations.push(
        el.animate([{ transform: 'translateY(330px)' }, { transform: 'translateY(0px)' }], {
          duration: 900,
          delay: idx * 90,
          easing: ease,
          fill: 'both',
        }),
      );
    });

    if (dotRef.current) {
      animations.push(
        dotRef.current.animate([{ transform: 'scale(0)' }, { transform: 'scale(1)' }], {
          duration: 500,
          delay: 480,
          easing: 'cubic-bezier(0.3, 1.5, 0.5, 1)',
          fill: 'both',
        }),
      );
    }

    if (ribbonRef.current) {
      const rEl = ribbonRef.current;
      rEl.style.opacity = '1';
      const rAnim = rEl.animate(
        [{ transform: 'translate3d(-12%, 0, 0)' }, { transform: 'translate3d(0, 0, 0)' }],
        { duration: 1200, easing: ease, fill: 'both' },
      );
      animations.push(rAnim);
      rAnim.onfinish = () => {
        rEl.style.opacity = '1';
        rAnim.cancel();
      };
    }

    if (portraitRef.current) {
      const pEl = portraitRef.current;
      pEl.style.willChange = 'transform';
      pEl.style.opacity = '1';
      const anim = pEl.animate(
        [{ transform: 'translate3d(0, 100%, 0)' }, { transform: 'translate3d(0, 0px, 0)' }],
        { duration: 1150, delay: 140, easing: ease, fill: 'both' },
      );
      animations.push(anim);
      anim.onfinish = () => {
        pEl.style.willChange = 'auto';
        pEl.style.opacity = '1';
        anim.cancel();
      };
    }

    if (scrollPromptRef.current) {
      animations.push(
        scrollPromptRef.current.animate(
          [
            { opacity: 0, transform: 'translateY(14px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          {
            duration: 750,
            delay: 520,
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

    return () => window.clearTimeout(finishTimer);
  }, [reducedMotion]);

  // Shared scroll loop: portrait drifts 0.12x (<= 6% on mobile), ribbon parallax 0.05x desktop
  useEffect(() => {
    if (reducedMotion) return;
    return subscribeScrollFrame(({ scrollY, isMobile }) => {
      if (portraitRef.current) {
        const factor = isMobile ? 0.06 : 0.12;
        const maxDrift = isMobile ? 24 : 90;
        const dy = Math.min(scrollY * factor, maxDrift);
        portraitRef.current.style.transform = `translate3d(0, ${dy.toFixed(2)}px, 0)`;
      }
      if (ribbonRef.current && !isMobile) {
        const rdy = Math.min(scrollY * 0.05, 45);
        ribbonRef.current.style.transform = `translate3d(0, ${rdy.toFixed(2)}px, 0)`;
      }
    });
  }, [reducedMotion]);

  const textStyle: React.CSSProperties = {
    fill: '#111111',
    stroke: '#111111',
    strokeWidth: '0.6px',
    fontWeight: 700,
    fontSize: '348px',
    fontVariationSettings: '"opsz" 96',
    letterSpacing: '0.015em',
  };

  return (
    <section
      id="top"
      aria-label="Vogue-DMH Masthead"
      className="hero-masthead relative overflow-hidden"
    >
      <div className="artboard-wrap hero-stage relative">
        {/* Layer (b): Top-left burgundy silk ribbon (above paper, below portrait and text) */}
        <div
          ref={ribbonRef}
          aria-hidden="true"
          className="hero-ribbon pointer-events-none select-none"
        >
          <img
            src="/assets/hero-ribbon.avif"
            alt=""
            width={1947}
            height={808}
            fetchPriority="high"
            className="w-full h-auto block"
          />
        </div>

        {/* Layer (a): VOGUE Masthead + Burgundy Full Stop */}
        <h1 className="sr-only">Vogue-DMH Unisex Salon</h1>
        <div aria-hidden="true" className="hero-vogue-row flex items-end select-none">
          <svg
            viewBox="0 0 1256 320"
            className="hero-vogue-svg block overflow-hidden"
            role="presentation"
          >
            <defs>
              {slices.map(([x, width], idx) => (
                <clipPath key={VOGUE_LETTERS[idx]} id={`vogue-slice-${idx}`}>
                  <rect x={x} y="-20" width={width} height="345" />
                </clipPath>
              ))}
            </defs>

            <text
              ref={measureTextRef}
              x="0"
              y="292"
              textLength="1256"
              lengthAdjust="spacingAndGlyphs"
              className="font-vogue"
              style={{ ...textStyle, opacity: 0, pointerEvents: 'none' }}
            >
              VOGUE
            </text>

            {reducedMotion ? (
              <text
                x="0"
                y="292"
                textLength="1256"
                lengthAdjust="spacingAndGlyphs"
                className="font-vogue"
                style={textStyle}
              >
                VOGUE
              </text>
            ) : (
              VOGUE_LETTERS.map((ch, idx) => (
                <g key={ch} clipPath={`url(#vogue-slice-${idx})`}>
                  <g
                    ref={(el) => {
                      lettersRef.current[idx] = el;
                    }}
                  >
                    <text
                      x="0"
                      y="292"
                      textLength="1256"
                      lengthAdjust="spacingAndGlyphs"
                      className="font-vogue"
                      style={textStyle}
                    >
                      VOGUE
                    </text>
                  </g>
                </g>
              ))
            )}
          </svg>
          <span ref={dotRef} className="hero-vogue-dot shrink-0" />
        </div>
      </div>

      {/* Layer (c): Hair-aware transparent cutout portrait, anchored to the hero viewport */}
      <div
        ref={portraitRef}
        className="hero-portrait-box hero-portrait-mask pointer-events-none select-none"
      >
        <img
          src="/assets/hero-portrait.avif"
          srcSet="/assets/hero-portrait-1200.avif 1200w, /assets/hero-portrait.avif 1448w"
          sizes="(max-width: 1023px) 1200px, 1448px"
          alt="Editorial portrait of a South Asian woman with chestnut waves and a gold hoop earring"
          width={1448}
          height={1086}
          fetchPriority="high"
          decoding="sync"
          className="w-full h-full object-cover object-top block"
        />
      </div>

      {/* Layer (d): Bottom right SCROLL + bobbing burgundy arrow, anchored to the hero viewport */}
      <div className="artboard-wrap hero-scroll-anchor">
        <div ref={scrollPromptRef} className="hero-scroll-prompt flex flex-col items-center">
          <span className="micro-label text-[#111111]">SCROLL</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 14 48"
            className="scroll-arrow-bob hero-scroll-arrow"
            fill="none"
          >
            <line x1="7" y1="0" x2="7" y2="45" stroke="var(--burgundy)" strokeWidth="1.1" />
            <path d="M2 40 L7 46 L12 40" stroke="var(--burgundy)" strokeWidth="1.1" fill="none" />
          </svg>
        </div>
      </div>

      {/* Bottom hairline at y 760u (desktop) / y 520u (mobile) */}
      <div className="artboard-wrap">
        <div data-reveal="" className="hairline-rule reveal-rule" />
      </div>

      <style>{`
        @media (min-width: 820px) {
          .hero-masthead {
            --model-scale: 0.91;
            min-height: 100svh;
            max-height: 100svh;
            height: 100svh;
            overflow: hidden;
            margin-top: calc(-1 * var(--header-h));
          }
          .hero-masthead .hero-stage {
            margin-top: var(--header-h);
          }
        }
        .hero-stage {
          height: calc(668 * var(--u));
          overflow: hidden;
        }
        .hero-ribbon {
          position: absolute;
          left: calc(-28 * var(--u));
          top: calc(52 * var(--u));
          width: calc(940 * var(--u));
          z-index: 1;
        }
        .hero-vogue-row {
          position: absolute;
          left: calc(74 * var(--u));
          top: calc(22 * var(--u));
          width: calc(1246 * var(--u));
          z-index: 2;
        }
        .hero-vogue-svg {
          width: calc(1180 * var(--u));
          height: calc(300 * var(--u));
        }
        .hero-vogue-dot {
          width: calc(52 * var(--u));
          height: calc(52 * var(--u));
          border-radius: 50%;
          background-color: var(--burgundy);
          margin-left: calc(8 * var(--u));
          margin-bottom: calc(24 * var(--u));
          display: inline-block;
        }
        .hero-portrait-box {
          position: absolute;
          left: calc(368 * var(--u));
          bottom: 0;
          width: calc(636 * var(--u));
          height: calc(454 * var(--u));
          z-index: 3;
        }
        @media (min-width: 820px) {
          .hero-portrait-box {
            /* Same horizontal centre (740u); scale only changes the rendered size. */
            bottom: 0;
            left: calc(740 * var(--u) - 270 * var(--u) * var(--model-scale) - 11px);
            width: calc(540 * var(--u) * var(--model-scale));
            height: auto;
          }
          .hero-portrait-box img {
            object-fit: contain;
            object-position: bottom;
            height: auto;
          }
        }
        .hero-scroll-anchor {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 24px;
          z-index: 6;
          pointer-events: none;
        }
        .hero-scroll-prompt {
          position: absolute;
          right: calc(72 * var(--u));
          bottom: 0;
          gap: 8px;
          display: flex;
          flex-direction: column;
          align-items: center;
          z-index: 6;
        }
        .hero-scroll-arrow {
          width: calc(14 * var(--u));
          height: calc(46 * var(--u));
        }
        @media (max-width: 819.98px) {
          .hero-scroll-anchor {
            bottom: calc(24px + env(safe-area-inset-bottom, 0px));
          }
        }
        @media (min-width: 820px) and (max-height: 700px) {
          .hero-vogue-row {
            width: calc(1150 * var(--u));
          }
          .hero-vogue-svg {
            width: calc(1084 * var(--u));
            height: calc(276 * var(--u));
          }
        }
        @media (max-width: 819.98px) {
          .hero-stage {
            height: calc(174 * var(--u));
          }
          .hero-ribbon {
            left: calc(-16 * var(--u));
            top: calc(20 * var(--u));
            width: calc(280 * var(--u));
          }
          .hero-vogue-row {
            left: calc(20 * var(--u));
            top: calc(20 * var(--u));
            width: calc(345 * var(--u));
          }
          .hero-vogue-svg {
            width: calc(316 * var(--u));
            height: calc(84 * var(--u));
          }
          .hero-vogue-dot {
            width: calc(14 * var(--u));
            height: calc(14 * var(--u));
            margin-left: calc(3 * var(--u));
            margin-bottom: calc(4 * var(--u));
          }
          .hero-portrait-box {
            left: calc(134 * var(--u));
            bottom: 0;
            width: calc(114 * var(--u));
            height: calc(116 * var(--u));
          }
          .hero-scroll-prompt {
            display: none;
          }
        }

        /* === Hero composition: keep heading-to-model relationship on viewports taller than the reference ===
           The 214/100 in the media query MUST equal --hero-ref-ratio * 100. */
        @media (min-width: 820px) and (max-aspect-ratio: 214/100) {
          .hero-masthead {
            --hero-ref-ratio: 2.14;
            --hero-cap-ratio: 1.5;
            --hero-h: min(100svh, calc(100vw / var(--hero-cap-ratio)));
            --hero-shift: max(0px, calc(var(--hero-h) - 100vw / var(--hero-ref-ratio)));
            height: var(--hero-h);
            min-height: var(--hero-h);
            max-height: var(--hero-h);
          }
          .hero-stage,
          .hairline-rule {
            translate: 0 var(--hero-shift);
          }
        }
      `}</style>
    </section>
  );
};
