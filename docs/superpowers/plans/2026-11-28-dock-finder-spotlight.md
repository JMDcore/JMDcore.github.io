# Finder and Spotlight Dock Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restore Finder, add a Spotlight dock control and remove Ajustes from the desktop dock without removing its functionality.

**Architecture:** Keep `APP_REGISTRY` as the catalog of available applications, but make `Dock` render an intentional subset plus Spotlight and Mission Control utilities. Finder returns as a registry-backed window with only valid portfolio destinations.

**Tech Stack:** React 19, TypeScript, Vitest, Vite

**Spec:** `docs/superpowers/specs/2026-11-28-dock-finder-spotlight-design.md`

## Global Constraints

- Do not change the initial Perfil, Proyectos and Academy window composition.
- Do not remove Settings functionality or deploy the site.
- Spotlight must reuse the existing overlay and search index.

## Review Focus

- The desktop dock must contain Finder and Spotlight but not Ajustes.
- Finder must open as a normal window and contain no retired routes.
- Spotlight must open from both the dock and existing top-bar/menu controls.
- Dock pointer and keyboard motion must continue to include all visible controls.
- Mobile application access must remain valid.

---

### Task 1: Curate the dock and restore Finder

**Files:**
- Modify: `src/shell/desktop/Dock.tsx`
- Modify: `src/shell/desktop/DesktopShell.tsx`
- Modify: `src/apps/registry.ts`
- Modify: `src/shell/desktop/WindowLayer.tsx`
- Modify: `src/shell/mobile/MobileAppView.tsx`
- Modify: `src/design-system/AppIcon.tsx`
- Create: `src/apps/finder/FinderApp.tsx`
- Modify: `src/app.css`
- Modify: affected tests under `src/`

**Interfaces:**
- `Dock` receives `onOpenSpotlight(trigger: HTMLButtonElement): void` alongside its application and Mission Control callbacks so focus can return to the invoking control.
- Finder consumes valid `PortfolioRoute` values and opens them through the existing window store.

- [x] **Step 1: Write failing behavior tests**

Assert the dock order, absence of Ajustes, Spotlight activation, Finder window opening and valid Finder destinations.

- [x] **Step 2: Run targeted tests and confirm expected failures**

Run: `npm test -- --run src/shell/desktop/desktop-shell.test.tsx src/shell/navigation.test.tsx src/apps/utility-apps.test.tsx`

- [x] **Step 3: Implement the curated dock, Finder and icons/styles**

- [x] **Step 4: Run targeted tests, full tests and production build**

- [x] **Step 5: Commit**

Commit message: `feat: restore Finder and Spotlight dock access`
