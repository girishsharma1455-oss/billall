# billall Ultra-Premium 3D Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the existing billall landing page into a dark cinematic 3D experience while preserving all copy, links, form behavior, and backend APIs.

**Architecture:** Keep Next.js page structure and CSS-token design system; convert tokens/utilities to dark glass. Add a lazy client-only React Three Fiber hero canvas behind existing hero content, a GSAP ScrollAnimations component driven by `data-reveal` attributes, and a MagneticLink for primary CTAs. Backend untouched.

**Tech Stack:** Next.js 15, React 19, three, @react-three/fiber v9, @react-three/drei v10, gsap + ScrollTrigger, existing plain CSS.

**Spec:** docs/superpowers/specs/2026-12-25-billall-3d-design.md

## Global Constraints
- Do not modify `billall/backend/` or any API endpoint, payload, or store.
- Do not change copy, anchors (`#features`, `#how-it-works`, `#security`, `#pricing`, `#faq`, `#request-demo`, `#top`), or `NEXT_PUBLIC_APP_URL` link targets.
- Do not change LeadForm fields, honeypot, validation, or success/error flow.
- No Tailwind CSS or Framer Motion (approved Approach A); no external 3D assets.
- Respect `prefers-reduced-motion` in CSS and JS; lazy-load the 3D scene; cap DPR/particles on mobile.
- No git commits unless the user asks.

## Review Focus
- Reduced-motion or WebGL-less visitor: must see the full readable landing page with no blank hero.
- Mobile 320px: hero canvas must not cause horizontal scroll or bury the preview card/CTAs.
- Lead form submit (valid + honeypot + invalid): behavior identical to before, `POST :4010/api/leads`.
- Keyboard focus visibility on dark glass inputs/buttons/links.
- Long page scroll: GSAP reveals must not leave sections stuck at opacity 0 if JS fails mid-load.

---
### Task 1: Dependencies
**Files:** Modify `frontend/package.json`, `frontend/package-lock.json`
- [ ] Install `three @react-three/fiber @react-three/drei gsap` and dev `@types/three` with `npm.cmd`.
- [ ] Verify: `npm.cmd ls three @react-three/fiber @react-three/drei gsap` exits 0.

### Task 2: Design system (globals.css)
**Files:** Modify `frontend/src/app/globals.css`
- [ ] Convert tokens to deep-navy/neon palette; body/sections/cards/inputs/tags become dark glass with glowing borders; preserve every existing class name, breakpoint (1024/820/600), and the reduced-motion block; add `:focus-visible` styles and hero-canvas positioning classes.
- [ ] Verify: site still loads at :3002 (HTTP 200) with no missing-class breakage (spot-check all section class names from page.tsx exist in CSS).

### Task 3: 3D hero scene
**Files:** Create `frontend/src/components/three/GlobeScene.tsx`, `frontend/src/components/three/Hero3D.tsx`
- [ ] `Hero3D` (client): dynamic-imports `GlobeScene` with `ssr:false`; renders CSS fallback when reduced-motion or no WebGL; unmounts scene when hero off-screen (IntersectionObserver).
- [ ] `GlobeScene`: points globe + inner sphere, 2 tilted orbital rings with node spheres, arc lines, `Sparkles`, `Float` geometry, pointer-parallax camera rig via `useFrame` + `state.pointer`; `dpr={[1,1.75]}`, `frameloop="always"` only while mounted; responsive globe offset via `useThree` size.
- [ ] Verify: `npm.cmd run build` passes; :3002 returns 200 and HTML contains hero content.

### Task 4: Animation components + page wiring
**Files:** Create `frontend/src/components/ScrollAnimations.tsx`, `frontend/src/components/MagneticLink.tsx`; Modify `frontend/src/app/page.tsx`, `frontend/src/components/LeadForm.tsx` (classes only if needed)
- [ ] `ScrollAnimations`: registers ScrollTrigger once, animates `[data-reveal]` (y+opacity, stagger by element), hero intro timeline, subtle parallax; no-ops under reduced-motion; cleans up triggers on unmount.
- [ ] `MagneticLink`: anchor wrapper translating toward pointer (max ~6px), resets on leave; disabled under reduced-motion/touch.
- [ ] `page.tsx`: mount `<Hero3D/>` in hero, `<MagneticLink>` on hero primary CTA, add `data-reveal` to section heads/cards/panels, mount `<ScrollAnimations/>`. Copy/links unchanged.
- [ ] Verify: build passes; anchors and `APP_URL` links present in rendered HTML.

### Task 5: Functional verification
- [ ] Frontend `npm.cmd run build` exit 0; backend typecheck unchanged (`npm.cmd run typecheck` in backend) if quick.
- [ ] `GET :4010/health` ok; `POST :4010/api/leads` honeypot submission returns 201 without storing; invalid payload returns 400.
- [ ] `GET :3002` 200; finall `:3000` 200 and `:4000/health` ok (untouched).
- [ ] Report exactly what was/was not verified (WebGL pixel rendering cannot be asserted by HTTP checks).
