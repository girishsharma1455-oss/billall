'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Global scroll animations for the landing page.
 * - Hero intro: elements marked [data-hero] rise/stagger in on load.
 * - Reveals: elements marked [data-reveal] fade-rise when scrolled into view
 *   (optional data-delay in seconds for staggering).
 * - Parallax: the hero 3D layer drifts slightly as the hero scrolls away.
 * No-ops entirely under prefers-reduced-motion. Content is visible by default:
 * GSAP only sets initial states at runtime, so a JS failure can never hide content.
 * Inline transforms are cleared after each reveal so CSS hover lifts still work.
 */
export default function ScrollAnimations() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Hero intro timeline
      const heroItems = gsap.utils.toArray<HTMLElement>('.hero [data-hero]');
      if (heroItems.length) {
        gsap.fromTo(
          heroItems,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.09, ease: 'power3.out', delay: 0.1, clearProps: 'transform,opacity' },
        );
      }

      // Subtle parallax on the 3D hero layer
      gsap.to('.hero-canvas', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
      });

      // Scroll-triggered reveals
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            delay: Number.parseFloat(el.dataset.delay || '0') || 0,
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: el, start: 'top 87%', once: true },
          },
        );
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);

    // FAQ <details> toggles change page height — keep trigger positions honest.
    const onToggleClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement)?.closest?.('summary')) {
        window.setTimeout(refresh, 350);
      }
    };
    document.addEventListener('click', onToggleClick);

    return () => {
      window.removeEventListener('load', refresh);
      document.removeEventListener('click', onToggleClick);
      ctx.revert();
    };
  }, []);

  return null;
}
