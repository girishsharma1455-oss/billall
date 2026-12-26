'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';

const GlobeScene = dynamic(() => import('./GlobeScene'), {
  ssr: false,
  loading: () => <div className="hero3d-fallback" aria-hidden="true" />,
});

/**
 * Full-bleed hero 3D layer (decorative, aria-hidden).
 * - Lazy-loads the Three.js scene client-only.
 * - Falls back to a CSS glow orb for reduced-motion users or no-WebGL devices.
 * - Unmounts the canvas while the hero is scrolled out of view (no idle GPU cost).
 * - Feeds a shared pointer ref to the camera rig (canvas itself is pointer-events:none,
 *   so text/CTAs above it stay fully clickable).
 */
export default function Hero3D() {
  const hostRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let webgl = false;
    try {
      webgl = Boolean(window.WebGLRenderingContext && document.createElement('canvas').getContext('webgl2'));
    } catch {
      webgl = false;
    }
    setEnabled(!reduced && webgl);

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current = {
        x: (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1,
        y: -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1),
      };
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let observer: IntersectionObserver | undefined;
    const el = hostRef.current;
    if (el && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '240px' });
      observer.observe(el);
    }

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      observer?.disconnect();
    };
  }, []);

  return (
    <div className="hero-canvas" ref={hostRef} aria-hidden="true">
      {enabled && visible ? <GlobeScene pointerRef={pointerRef} /> : <div className="hero3d-fallback" />}
    </div>
  );
}
