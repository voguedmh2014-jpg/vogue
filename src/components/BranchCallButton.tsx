import React, { useEffect, useId, useRef, useState } from 'react';
import { Phone } from 'lucide-react';
import { BRANCH_CALL_OPTIONS } from '../data/salonData';

export type BranchButtonVariant = 'header' | 'hero' | 'drawer' | 'footer-outline';
export type ExpandDirection = 'up' | 'down';

interface BranchCallButtonProps {
  label?: string;
  variant: BranchButtonVariant;
  direction?: ExpandDirection;
  showArrow?: boolean;
  className?: string;
}

export const BranchCallButton: React.FC<BranchCallButtonProps> = ({
  label = 'BOOK APPOINTMENT',
  variant,
  direction = 'down',
  showArrow = false,
  className = '',
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const isPill = variant === 'hero' || variant === 'drawer';

  return (
    <div
      ref={containerRef}
      className={`branch-call-wrap branch-call-wrap--${variant} ${className}`.trim()}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
        className={`branch-call-trigger branch-call-trigger--${variant} micro-label`}
      >
        <span>{label}</span>
        {showArrow && (
          <svg
            aria-hidden="true"
            viewBox="0 0 22 14"
            className="branch-call-arrow"
            fill="none"
          >
            <line
              x1="0"
              y1="7"
              x2="20"
              y2="7"
              stroke="currentColor"
              strokeWidth="1.35"
            />
            <path
              d="M14 1.5L20 7L14 12.5"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      <div
        id={panelId}
        aria-hidden={!open}
        className={`branch-call-menu branch-call-menu--${direction} ${
          isPill ? 'branch-call-menu--pill' : ''
        } ${open ? 'is-open' : ''}`.trim()}
      >
        {BRANCH_CALL_OPTIONS.map((option) => (
          <a
            key={option.id}
            href={option.href}
            tabIndex={open ? 0 : -1}
            aria-label={`Call ${option.label} branch at ${option.display}`}
            onClick={() => setOpen(false)}
            className={`branch-call-option micro-label ${
              isPill ? 'branch-call-option--pill' : ''
            }`.trim()}
          >
            <Phone size={15} strokeWidth={1.8} aria-hidden="true" className="shrink-0" />
            <span>{option.label}</span>
          </a>
        ))}
      </div>

      <style>{`
        .branch-call-wrap {
          position: relative;
          display: inline-block;
        }
        .branch-call-wrap--hero,
        .branch-call-wrap--drawer,
        .branch-call-wrap--footer-outline {
          display: block;
          width: 100%;
        }

        .branch-call-trigger {
          border-radius: 0;
          cursor: pointer;
          border: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          white-space: nowrap;
          transition: background-color 250ms var(--ease), transform 250ms var(--ease);
        }

        .branch-call-trigger--header {
          width: calc(268 * var(--u));
          height: calc(54 * var(--u));
          background-color: var(--burgundy);
          color: var(--cream-on-burgundy);
        }
        .branch-call-trigger--header:hover {
          background-color: var(--burgundy-deep);
          transform: translateY(-1px);
        }
        .branch-call-trigger--header:active {
          transform: translateY(0);
        }

        .branch-call-trigger--hero,
        .branch-call-trigger--drawer {
          width: 100%;
          height: 64px;
          border-radius: 16px;
          background-color: #7A0F2B;
          color: #FFFFFF;
          gap: 14px;
          font-family: "DM Sans", sans-serif;
          font-size: clamp(12px, 3.2vw, 13.5px);
          font-weight: 600;
          line-height: 1;
          letter-spacing: 0.25em;
          transition: background-color 200ms ease, transform 200ms ease;
        }
        .branch-call-trigger--hero:active,
        .branch-call-trigger--drawer:active {
          background-color: #59091E;
          transform: scale(0.99);
        }

        .branch-call-trigger--footer-outline {
          width: 100%;
          height: calc(52 * var(--u));
          border: 1px solid var(--burgundy);
          background-color: transparent;
          color: var(--burgundy);
        }
        .branch-call-trigger--footer-outline:hover {
          background-color: rgba(93, 6, 22, 0.06);
        }

        .branch-call-arrow {
          width: 20px;
          height: 13px;
          flex-shrink: 0;
        }

        /* Overlaid dropdown / dropup menu — zero layout push */
        .branch-call-menu {
          position: absolute;
          left: 0;
          right: 0;
          z-index: 90;
          display: flex;
          flex-direction: column;
          background-color: var(--burgundy);
          box-shadow: 0 12px 28px rgba(34, 4, 10, 0.22);
          max-height: 0;
          opacity: 0;
          visibility: hidden;
          overflow: hidden;
          transition:
            max-height 250ms var(--ease),
            opacity 220ms var(--ease),
            transform 250ms var(--ease),
            visibility 0s linear 250ms;
        }
        .branch-call-menu--down {
          top: calc(100% + 6px);
          transform: translateY(-6px);
        }
        .branch-call-menu--up {
          bottom: calc(100% + 8px);
          transform: translateY(6px);
        }
        .branch-call-menu--pill {
          background-color: #7A0F2B;
          border-radius: 16px;
        }
        .branch-call-menu.is-open {
          max-height: 140px;
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
          transition:
            max-height 250ms var(--ease),
            opacity 220ms var(--ease),
            transform 250ms var(--ease),
            visibility 0s linear 0s;
        }

        .branch-call-option {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          min-height: 50px;
          padding-inline: 16px;
          color: var(--cream-on-burgundy);
          text-decoration: none;
          transition: background-color 180ms var(--ease);
        }
        .branch-call-option + .branch-call-option {
          border-top: 1px solid rgba(253, 246, 240, 0.22);
        }
        .branch-call-option:hover {
          background-color: var(--burgundy-deep);
        }
        .branch-call-option:focus-visible {
          outline: 2px solid var(--cream-on-burgundy);
          outline-offset: -3px;
          background-color: var(--burgundy-deep);
        }
        .branch-call-option--pill {
          min-height: 52px;
          color: #FFFFFF;
          font-family: "DM Sans", sans-serif;
          font-size: clamp(12px, 3.2vw, 13.5px);
          font-weight: 600;
          letter-spacing: 0.22em;
        }
        .branch-call-option--pill:hover,
        .branch-call-option--pill:focus-visible {
          background-color: #59091E;
        }

        @media (prefers-reduced-motion: reduce) {
          .branch-call-menu {
            transition: none;
          }
        }
      `}</style>
    </div>
  );
};
