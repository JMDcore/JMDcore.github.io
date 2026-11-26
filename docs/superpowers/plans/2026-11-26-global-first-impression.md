# Global First Impression Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refine the initial desktop composition and mobile home so JMDCore OS presents a coherent, professional first impression.

**Architecture:** Keep the existing window manager and shell behavior. Change only fresh/reset desktop geometry, inactive-window presentation, contact-widget layering, and the mobile home composition; use existing content and assets throughout.

**Tech Stack:** React 19, TypeScript, CSS, Zustand, Vitest, Testing Library, Playwright

**Spec:** `docs/superpowers/specs/2026-11-26-global-first-impression-design.md`

## Global Constraints

- Local-only; do not deploy.
- Preserve every existing route and desktop interaction.
- Persisted user geometry remains authoritative.
- No invented claims or new dependencies.
- Desktop and mobile must remain free of horizontal overflow.

## Review Focus

- Fresh 1440×900 desktop reveals all three initial windows while Perfil remains dominant.
- Reset desktop produces the same composition and does not disturb persistence behavior.
- Narrow desktop geometry remains clamped and usable.
- Mobile identity card, tour, status, app grid, and dock remain independently reachable.
- Reduced motion and inactive-window focus behavior remain unchanged.

---

### Task 1: Editorial desktop stage

**Files:**
- Modify: `src/window-manager/defaults.ts`
- Modify: `src/window-manager/window-manager.test.ts`
- Modify: `src/app.css`
- Modify: `tests/e2e/desktop.spec.ts`

**Interfaces:**
- Consumes: `createInitialDesktopState(viewport: Viewport): DesktopState`.
- Produces: the approved fresh/reset geometry for Perfil, Proyectos, and Monitor del sistema.

- [ ] Add failing geometry assertions for the intended relative positions, visible reveals, and focused Perfil window.
- [ ] Add a failing browser assertion that each initial window has a meaningful visible area and the desktop does not overflow.
- [ ] Run the targeted tests and confirm RED against the current composition.
- [ ] Implement the revised geometry and refine inactive-window, wallpaper, and contact-widget presentation.
- [ ] Run the targeted unit and desktop browser tests and confirm GREEN.
- [ ] Commit the desktop stage.

### Task 2: Editorial mobile home

**Files:**
- Modify: `src/shell/mobile/MobileHome.tsx`
- Modify: `src/shell/mobile/mobile-shell.test.tsx`
- Modify: `src/app.css`
- Modify: `tests/e2e/mobile.spec.ts`

**Interfaces:**
- Consumes: `portfolioContent.profile`, `portfolioContent.cv.location`, the approved profile image, and `APP_REGISTRY`.
- Produces: a mobile identity header, one profile spotlight, compact system strip, tour control, app grid, and dock.

- [ ] Add failing component assertions for the portrait identity, profile spotlight, compact system state, ten apps, and four dock apps.
- [ ] Add a failing browser assertion for the new mobile hierarchy and overflow containment.
- [ ] Run the targeted tests and confirm RED against the current mobile home.
- [ ] Implement the semantic mobile structure and responsive styling without changing navigation behavior.
- [ ] Run the targeted component and mobile browser tests and confirm GREEN.
- [ ] Visually inspect fresh desktop and mobile states, then run the full unit suite, typecheck, build, and affected browser specs.
- [ ] Commit the mobile home and final polish.
