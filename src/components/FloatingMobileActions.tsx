import React, { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import { PHONE_PRIMARY } from '../data/salonData';
import { subscribeScrollFrame } from '../hooks/useEditorialScroll';

interface FloatingMobileActionsProps {
  recMode: boolean;
}

export const FloatingMobileActions: React.FC<FloatingMobileActionsProps> = ({
  recMode,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (recMode) {
      setVisible(false);
      return;
    }

    return subscribeScrollFrame(({ scrollY, viewportHeight, isMobile }) => {
      if (!isMobile) {
        setVisible(false);
        return;
      }
      const heroThreshold = 420;
      const contactEl = document.getElementById('contact');
      const contactTop = contactEl
        ? contactEl.getBoundingClientRect().top
        : Infinity;
      const pastHero = scrollY > heroThreshold;
      const beforeFooter = contactTop > viewportHeight * 0.9;
      setVisible(pastHero && beforeFooter);
    });
  }, [recMode]);

  if (recMode) return null;

  return (
    <div
      aria-label="Quick contact actions"
      className="fixed min-[820px]:hidden flex flex-col z-40"
      style={{
        right: '8px',
        bottom: 'calc(16px + env(safe-area-inset-bottom, 0px))',
        gap: '12px',
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'auto' : 'none',
        transform: visible ? 'translateY(0)' : 'translateY(10px)',
        transition: 'opacity 280ms var(--ease), transform 280ms var(--ease)',
      }}
    >
      <a
        href={PHONE_PRIMARY.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message Vogue-DMH on WhatsApp"
        className="flex items-center justify-center rounded-full no-underline"
        style={{
          width: '52px',
          height: '52px',
          backgroundColor: 'var(--burgundy)',
          color: 'var(--cream-on-burgundy)',
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.12c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.38-5.16-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.6.86 2.09.94 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.39-.45.53-.15.15-.31.32-.13.62.18.3.78 1.29 1.68 2.09 1.15 1.03 2.12 1.35 2.42 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.07.12.07.72-.17 1.4z" />
        </svg>
      </a>
      <a
        href={PHONE_PRIMARY.href}
        aria-label="Call Vogue-DMH"
        className="flex items-center justify-center rounded-full no-underline"
        style={{
          width: '52px',
          height: '52px',
          backgroundColor: 'var(--burgundy)',
          color: 'var(--cream-on-burgundy)',
        }}
      >
        <Phone size={20} strokeWidth={1.6} aria-hidden="true" />
      </a>
    </div>
  );
};
