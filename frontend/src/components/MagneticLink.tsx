'use client';

import { useRef, type ReactNode, type PointerEvent as ReactPointerEvent } from 'react';

type MagneticLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
};

/**
 * Anchor with a subtle magnetic pull toward the pointer (max ~6px).
 * Disabled for reduced-motion users and touch pointers; keyboard/focus
 * behavior is exactly that of a plain anchor.
 */
export default function MagneticLink({ href, className, children, ariaLabel }: MagneticLinkProps) {
  const wrapRef = useRef<HTMLSpanElement>(null);

  function onPointerMove(e: ReactPointerEvent<HTMLSpanElement>) {
    const el = wrapRef.current;
    if (!el || e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    const clamp = (v: number, max: number) => Math.max(-max, Math.min(max, v * 0.18));
    el.style.transition = 'transform 0.18s ease-out';
    el.style.transform = `translate(${clamp(x, 6).toFixed(1)}px, ${clamp(y, 6).toFixed(1)}px)`;
  }

  function onPointerLeave() {
    const el = wrapRef.current;
    if (!el) return;
    el.style.transition = 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)';
    el.style.transform = 'translate(0px, 0px)';
  }

  return (
    <span
      className="magnetic"
      ref={wrapRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={{ display: 'inline-block' }}
    >
      <a className={className} href={href} aria-label={ariaLabel}>
        {children}
      </a>
    </span>
  );
}
