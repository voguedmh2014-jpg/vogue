import { useEffect, useState } from 'react';
import { whenContentsReady } from '../utils/imageReady';

interface ScrollFrameState {
  scrollY: number;
  viewportHeight: number;
  isMobile: boolean;
  reducedMotion: boolean;
}

type ScrollSubscriber = (state: ScrollFrameState) => void;

const subscribers = new Set<ScrollSubscriber>();
let rafId: number | null = null;
let listenersBound = false;

function readScrollState(): ScrollFrameState {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.innerWidth < 820;
  return {
    scrollY: window.scrollY || window.pageYOffset || 0,
    viewportHeight: window.innerHeight || 900,
    isMobile,
    reducedMotion,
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
      return { reducedMotion: false, isMobile: false };
    }
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 820;
    return { reducedMotion, isMobile };
  });

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      const reducedMotion = mqMotion.matches;
      const isMobile = window.innerWidth < 820;
      setFlags({ reducedMotion, isMobile });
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
    if (skipAnimation || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const mapTargetToReveal = new Map<Element, HTMLElement[]>();
    const registered = new Set<HTMLElement>();

    let interval: number | null = null;
    let revealAllTimer: number | null = null;
    let hasScrolled = false;

    const revealNow = (el: HTMLElement) => {
      if (el.classList.contains('is-visible')) return;
      const delay = el.dataset.revealDelay;
      if (delay) {
        el.style.transitionDelay = `${delay}ms`;
      }
      el.classList.add('is-visible');
    };

    // Start the fade only when contained images are decoded, with a timeout
    // fallback so a slow or failed image cannot leave the section invisible.
    const revealWhenReady = async (el: HTMLElement) => {
      await whenContentsReady(el);
      revealNow(el);
    };

    const stopIntervalWhenDone = () => {
      for (const el of registered) {
        if (!el.classList.contains('is-visible')) return;
      }
      if (interval !== null) {
        window.clearInterval(interval);
        interval = null;
      }
    };

    // Failsafe for webviews where IntersectionObserver callbacks never fire.
    // Only registered targets are checked and no rAF is used.
    const checkFailsafe = (aboveFoldOnly = false) => {
      const vh = window.innerHeight;
      // At page top stay strict so the initial frame matches the pre-failsafe
      // layout; the extra 25% pre-roll only applies after the first scroll.
      const limit = aboveFoldOnly || hasScrolled ? vh * 1.25 : vh;
      for (const el of registered) {
        if (el.classList.contains('is-visible')) continue;
        const rect = el.getBoundingClientRect();
        const inRange = aboveFoldOnly ? rect.top <= vh : rect.top <= limit && rect.bottom >= 0;
        if (inRange) revealNow(el);
      }
      stopIntervalWhenDone();
    };

    const startInterval = () => {
      if (interval === null) interval = window.setInterval(checkFailsafe, 500);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const list = mapTargetToReveal.get(entry.target) ?? [];
            for (const el of list) void revealWhenReady(el);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -2% 0px' },
    );

    const register = (el: HTMLElement) => {
      if (registered.has(el)) return;
      registered.add(el);
      const observeTarget =
        el.classList.contains('reveal-line') && el.parentElement ? el.parentElement : el;
      const existing = mapTargetToReveal.get(observeTarget) ?? [];
      existing.push(el);
      mapTargetToReveal.set(observeTarget, existing);
      observer.observe(observeTarget);
      startInterval();
    };

    targets.forEach(register);

    // Lazily loaded sections add [data-reveal] nodes after this hook runs.
    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (!(node instanceof HTMLElement)) continue;
          if (node.matches('[data-reveal]')) register(node);
          node.querySelectorAll<HTMLElement>('[data-reveal]').forEach(register);
        }
      }
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    const onScroll = () => {
      hasScrolled = true;
      checkFailsafe();
    };
    const onPassive = () => checkFailsafe();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onPassive, { passive: true });
    document.addEventListener('visibilitychange', onPassive);
    window.addEventListener('pageshow', onPassive);
    startInterval();
    revealAllTimer = window.setTimeout(() => checkFailsafe(true), 4000);

    return () => {
      mutations.disconnect();
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onPassive);
      document.removeEventListener('visibilitychange', onPassive);
      window.removeEventListener('pageshow', onPassive);
      if (interval !== null) window.clearInterval(interval);
      if (revealAllTimer !== null) window.clearTimeout(revealAllTimer);
    };
  }, [skipAnimation]);
}
