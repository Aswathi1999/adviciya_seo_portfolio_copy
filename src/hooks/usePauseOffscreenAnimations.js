'use client';

import { useEffect } from 'react';

/**
 * Pauses the ambient CSS loops (float blobs, sparkles, marquee, icon micro-animations) inside
 * home-page sections that are off-screen, and resumes them 200px before they scroll back into view.
 * Without this every loop on the page keeps the frame pipeline busy even when nothing animating
 * is visible. Only CSS animations are affected — framer-motion and timers keep running.
 * Paired with the `[data-offscreen]` rule in globals.css.
 */
export default function usePauseOffscreenAnimations() {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.toggleAttribute('data-offscreen', !entry.isIntersecting);
      }
    }, { rootMargin: '200px 0px' });

    // Lazy (next/dynamic) sections live inside PortfolioPage's `.cv-auto` wrappers and may still be
    // waiting to hydrate — adding an attribute to them before hydration causes a React hydration
    // mismatch. So observe the wrappers (hydrated with the page) instead of the sections inside
    // them; the remaining sections (hero, websites) are statically imported and already hydrated.
    // Keep scanning because the websites section is replaced once its data arrives.
    const observed = new WeakSet();
    const scan = () => {
      document.querySelectorAll('.cv-auto, section').forEach((el) => {
        if (observed.has(el)) return;
        if (el.tagName === 'SECTION' && el.closest('.cv-auto')) return;
        observed.add(el);
        io.observe(el);
      });
    };
    scan();
    const mutationObserver = new MutationObserver(scan);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      io.disconnect();
    };
  }, []);
}
