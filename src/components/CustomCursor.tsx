import React, { useEffect, useRef, useState } from 'react';

interface CustomCursorProps {
  recMode: boolean;
  reducedMotion: boolean;
}

export const CustomCursor: React.FC<CustomCursorProps> = ({
  recMode,
  reducedMotion,
}) => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (recMode || reducedMotion) {
      document.body.classList.remove('has-custom-cursor');
      setEnabled(false);
      return;
    }

    const mqPointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => {
      const ok = mqPointer.matches && window.innerWidth >= 820;
      setEnabled(ok);
      document.body.classList.toggle('has-custom-cursor', ok);
    };
    sync();
    mqPointer.addEventListener('change', sync);
    window.addEventListener('resize', sync, { passive: true });
    return () => {
      document.body.classList.remove('has-custom-cursor');
      mqPointer.removeEventListener('change', sync);
      window.removeEventListener('resize', sync);
    };
  }, [recMode, reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      setVisible(true);
      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('a, button, .gallery-tile, [role="tab"]'),
      );
      setExpanded(isInteractive);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const size = expanded ? 48 : 10;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[150]"
      style={{
        opacity: visible ? 1 : 0,
        transition: 'opacity 180ms ease',
      }}
    >
      <div
        style={{
          width: `${size}px`,
          height: `${size}px`,
          marginLeft: `${-size / 2}px`,
          marginTop: `${-size / 2}px`,
          borderRadius: '50%',
          backgroundColor: expanded ? 'transparent' : 'var(--burgundy)',
          border: expanded ? '1.5px solid var(--burgundy)' : 'none',
          transition:
            'width 220ms var(--ease), height 220ms var(--ease), margin 220ms var(--ease), background-color 200ms var(--ease)',
        }}
      />
    </div>
  );
};
