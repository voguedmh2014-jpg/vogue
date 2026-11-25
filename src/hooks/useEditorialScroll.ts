import { useEffect, useState } from 'react';
import { isRecordModeSearch } from '../utils/salonLogic';

export interface ScrollFrameState {
  scrollY: number;
  viewportHeight: number;
  isMobile: boolean;
  reducedMotion: boolean;
  recMode: boolean;
}

type ScrollSubscriber = (state: ScrollFrameState) => void;

const subscribers = new Set<ScrollSubscriber>();
let rafId: number | null = null;
let listenersBound = false;

function readScrollState(): ScrollFrameState {
  const recMode = isRecordModeSearch(window.location.search);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.innerWidth < 820;
  return {
    scrollY: window.scrollY || window.pageYOffset || 0,
    viewportHeight: window.innerHeight || 900,
    isMobile,
    reducedMotion,
    recMode,
  };
}

function flushScrollFrame() {
  rafId = null;
  if (document.hidden) return;
  const state = readScrollState();
  subscribers.forEach((cb) => cb(state));
}

function scheduleScrollFrame() {
  if (document.hidden || rafId !== null) return;
  rafId = window.requestAnimationFrame(flushScrollFrame);
}

function handleVisibilityChange() {
  if (!document.hidden) {
    scheduleScrollFrame();
  } else if (rafId !== null) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
}

function ensureGlobalScrollLoop() {
  if (listenersBound) return;
  listenersBound = true;
  window.addEventListener('scroll', scheduleScrollFrame, { passive: true });
  window.addEventListener('resize', scheduleScrollFrame, { passive: true });
  document.addEventListener('visibilitychange', handleVisibilityChange);
}

export function subscribeScrollFrame(cb: ScrollSubscriber): () => void {
  ensureGlobalScrollLoop();
  subscribers.add(cb);
  cb(readScrollState());
  return () => {
    subscribers.delete(cb);
  };
}

export function useEditorialFlags() {
  const [flags, setFlags] = useState(() => {
    if (typeof window === 'undefined') {
      return { recMode: false, reducedMotion: false, isMobile: false };
    }
    const recMode = isRecordModeSearch(window.location.search);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 820;
    return { recMode, reducedMotion, isMobile };
  });

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      const recMode = isRecordModeSearch(window.location.search);
      const reducedMotion = mqMotion.matches;
      const isMobile = window.innerWidth < 820;
      document.documentElement.classList.toggle('is-rec-mode', recMode);
      setFlags({ recMode, reducedMotion, isMobile });
    };
    update();
    mqMotion.addEventListener('change', update);
    window.addEventListener('resize', update, { passive: true });
    return () => {
      mqMotion.removeEventListener('change', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return flags;
}

/**
 * Observes elements with [data-reveal] and adds `.is-visible` once entered.
 */
export function useIntersectionReveals(skipAnimation: boolean) {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (skipAnimation) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const mapTargetToReveal = new Map<Element, HTMLElement[]>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const list = mapTargetToReveal.get(entry.target) ?? [];
            for (const el of list) {
              const delay = el.dataset.revealDelay;
              if (delay) {
                el.style.transitionDelay = `${delay}ms`;
              }
              el.classList.add('is-visible');
            }
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -2% 0px' },
    );

    targets.forEach((el) => {
      const observeTarget =
        el.classList.contains('reveal-line') && el.parentElement
          ? el.parentElement
          : el;
      const existing = mapTargetToReveal.get(observeTarget) ?? [];
      existing.push(el);
      mapTargetToReveal.set(observeTarget, existing);
    });

    mapTargetToReveal.forEach((_, observeTarget) => observer.observe(observeTarget));
    return () => observer.disconnect();
  }, [skipAnimation]);
}
