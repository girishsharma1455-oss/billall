# billall 3D Redesign — Design

**Intent:** Transform the existing InvoiceFlow AI landing page in `D:\giri\billall\frontend` into a futuristic, cinematic, dark 3D experience without creating a new project or changing any functionality.

**Current state (Stage 1 findings):** Next.js 15 + React 19, App Router, single page (`src/app/page.tsx`) + `LeadForm` client component, hand-written `globals.css` design tokens (indigo/violet), Express lead API on :4010 storing JSON leads. No dashboard/sidebar/auth/SQLite/VPN code exists in billall; login/register/privacy/terms are external links via `NEXT_PUBLIC_APP_URL`.

## Goals
- Dark cinematic theme: deep navy background, neon blue/violet lighting, glassmorphism cards, holographic borders.
- Lazy-loaded interactive 3D hero (procedural points globe, orbital rings, glowing nodes/arcs, particles, floating geometry, pointer-parallax camera).
- GSAP ScrollTrigger reveals + parallax; magnetic primary CTA; glowing hover borders.
- Restyle every existing section/component consistently (header, hero preview, trust bar, features, steps, audit, security, pricing, FAQ, lead form, CTA band, footer).
- Preserve all copy, section order, anchors, CTA links, form fields/honeypot/states, and backend APIs byte-for-byte in behavior.

## Non-goals
- No new pages, routes, dashboard, auth, or backend changes.
- No Tailwind/Framer Motion migration (Approach A, approved): existing CSS-token system is extended instead of rewritten; GSAP is the single scroll-animation library.
- No external 3D models/textures (procedural geometry only, no network assets).
- No commits unless the user asks.

## Constraints
- Backend (`backend/`, ports, JSON store, endpoints) untouched.
- `LeadForm.tsx` submit logic, payload (`name,email,company,teamSize,message,source:'landing',website`), honeypot, and success/error states unchanged.
- Reduced-motion users get no 3D rotation/GSAP motion (CSS fallback + JS `matchMedia` gate); WebGL-unavailable/no-JS users keep the existing gradient hero.
- Mobile: capped DPR and particle counts, globe repositioned/scaled, no horizontal overflow.

## Approach (approved A)
Extend `globals.css` tokens to a dark neon glass system keeping every existing class name; add a client-only lazy 3D hero (`next/dynamic`, `ssr:false`) absolutely positioned behind hero content; add a small GSAP ScrollAnimations client component (`data-reveal` attributes added in `page.tsx`) and a MagneticLink wrapper for primary CTAs.

## Builder calls left open
- Exact globe point count/colors and ring tilts (tuned by eye via build screenshot-less checks; values in code).
- Whether preview card stays opaque-white or dark glass (chosen: dark glass for cohesion).
