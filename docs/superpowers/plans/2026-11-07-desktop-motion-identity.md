# Desktop Motion Identity Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give JMDCore OS a continuous Dock, spatial app launching, physical window resizing and dimensional Mission Control.

**Architecture:** A small pure geometry module calculates Dock influence and FLIP transforms. `DesktopShell` orchestrates finite Web Animations around the existing reducer, while CSS owns material, depth and reduced-motion presentation. Existing application and window state contracts remain unchanged.

**Tech Stack:** React 19, TypeScript, CSS custom properties, Web Animations API, Vitest, Testing Library, Playwright.

**Spec:** `docs/superpowers/specs/2026-11-07-desktop-motion-identity-design.md`

## Global Constraints

- Keep all work local on `feat/jmdcore-os-local`; do not publish, merge or deploy.
- Add no animation or icon dependency.
- Preserve existing Genie semantics and adaptive mobile behaviour.
- Skip decorative spatial motion for both JMDCore and operating-system reduced-motion preferences.
- Keep Dock controls accessible as labelled buttons.

## Review Focus

- Pointer leaves the Dock mid-wave: every icon must return to scale 1 and lift 0; covered in Task 1 component test.
- Pointer is outside the 150 px field: far icons must remain at rest; covered in Task 1 unit test.
- A visitor opens an already-open app: focus it without replaying the new-app launch; covered in Task 2 component test.
- Web Animations is unavailable or reduced motion is active: open/maximize state must update immediately; covered in Tasks 2 and 3 component tests.
- Mission Control contains minimized and active windows: both must remain selectable and visually identified; covered in Task 4 component and browser tests.

---

### Task 1: Continuous Dock field and premium icon material

**Files:**
- Create: `src/shell/desktop/dock-motion.ts`
- Create: `src/shell/desktop/dock-motion.test.ts`
- Modify: `src/shell/desktop/Dock.tsx`
- Modify: `src/design-system/AppIcon.tsx`
- Modify: `src/app.css`

**Interfaces:**
- Produces: `calculateDockMotion(pointerX: number, centres: number[], radius?: number): DockItemMotion[]` where each result contains `scale`, `lift` and `influence`.
- Produces: Dock CSS variables `--dock-scale`, `--dock-lift` and `--dock-influence` on each `.dock__app`.

- [ ] **Step 1: Write failing geometry and Dock interaction tests**

Pin centre influence to `{ scale: 1.42, lift: 18, influence: 1 }`, half-radius influence to `{ scale: 1.21, lift: 9, influence: 0.5 }`, and outside-radius values to rest. Add a Dock test that moves/focuses across mocked button rectangles and verifies reset on pointer leave.

- [ ] **Step 2: Run the focused tests and verify RED**

Run: `npm test -- src/shell/desktop/dock-motion.test.ts src/shell/desktop/desktop-shell.test.tsx`

- [ ] **Step 3: Implement the geometry and CSS-variable Dock controller**

Use a 150 px smoothstep influence field, pointer/focus handlers and an immediate reduced-motion reset. Add layered icon surface/gloss styling without changing application labels or SVG semantics.

- [ ] **Step 4: Run focused tests and verify GREEN**

Run: `npm test -- src/shell/desktop/dock-motion.test.ts src/shell/desktop/desktop-shell.test.tsx`

- [ ] **Step 5: Commit**

Commit message: `feat: add continuous dock motion`

### Task 2: Dock-linked application launch

**Files:**
- Modify: `src/shell/desktop/dock-motion.ts`
- Modify: `src/shell/desktop/dock-motion.test.ts`
- Modify: `src/shell/desktop/window-transition.ts`
- Modify: `src/shell/desktop/window-transition.test.ts`
- Modify: `src/shell/desktop/DesktopShell.tsx`
- Modify: `src/shell/desktop/desktop-shell.test.tsx`
- Modify: `src/app.css`

**Interfaces:**
- Produces: `animateDockLaunch(icon: HTMLElement | null): Promise<void>`.
- Extends: `animateWindowFromDock(element, dock, kind?: 'restore' | 'open'): Promise<void>`.

- [ ] **Step 1: Write failing launch lifecycle tests**

Prove a closed app dispatches open immediately, marks its Dock icon as launching, and starts an `open` transition after the rendered frame exists. Prove an already-open app only focuses and reduced motion performs no decorative animation.

- [ ] **Step 2: Run focused tests and verify RED**

Run: `npm test -- src/shell/desktop/dock-motion.test.ts src/shell/desktop/window-transition.test.ts src/shell/desktop/desktop-shell.test.tsx`

- [ ] **Step 3: Implement icon response and Dock-origin open motion**

Use WAAPI keyframes on the icon and the existing transition token lifecycle in `DesktopShell`; state changes must never await decorative motion.

- [ ] **Step 4: Run focused tests and verify GREEN**

Run: `npm test -- src/shell/desktop/dock-motion.test.ts src/shell/desktop/window-transition.test.ts src/shell/desktop/desktop-shell.test.tsx`

- [ ] **Step 5: Commit**

Commit message: `feat: launch apps from the dock`

### Task 3: Physical maximize and window depth

**Files:**
- Modify: `src/shell/desktop/window-transition.ts`
- Modify: `src/shell/desktop/window-transition.test.ts`
- Modify: `src/shell/desktop/DesktopShell.tsx`
- Modify: `src/shell/desktop/WindowLayer.tsx`
- Modify: `src/shell/desktop/desktop-shell.test.tsx`
- Modify: `src/app.css`

**Interfaces:**
- Produces: `calculateGeometryFlip(from: DOMRect, to: DOMRect): GeometryFlip`.
- Produces: `animateWindowGeometry(element: HTMLElement | null, from: DOMRect): Promise<void>`.
- Consumes: existing window reducer `toggleMaximize` action without changing persistence.

- [ ] **Step 1: Write failing FLIP and maximize lifecycle tests**

Pin translation and scale from hand-derived rectangles. Verify maximize dispatches immediately, starts the visual transition after layout, and bypasses animation under reduced motion.

- [ ] **Step 2: Run focused tests and verify RED**

Run: `npm test -- src/shell/desktop/window-transition.test.ts src/shell/desktop/desktop-shell.test.tsx`

- [ ] **Step 3: Implement FLIP orchestration and active/inactive depth styling**

Capture the pre-dispatch wrapper rectangle, animate the new frame from the inverse transform on the next animation frame, and keep transitions cancellable.

- [ ] **Step 4: Run focused tests and verify GREEN**

Run: `npm test -- src/shell/desktop/window-transition.test.ts src/shell/desktop/desktop-shell.test.tsx`

- [ ] **Step 5: Commit**

Commit message: `feat: animate window geometry changes`

### Task 4: Dimensional Mission Control and browser validation

**Files:**
- Create: `src/shell/mission-control/mission-control.test.tsx`
- Modify: `src/shell/mission-control/MissionControl.tsx`
- Modify: `src/app.css`
- Modify: `tests/e2e/desktop.spec.ts`
- Modify: `tests/e2e/accessibility.spec.ts`

**Interfaces:**
- Consumes: `AppIcon` and existing `WindowInstance` state.
- Produces: `data-mission-index`, `data-active` and `data-minimized` visual-state hooks.

- [ ] **Step 1: Write failing Mission Control and browser tests**

Assert real app icons, z-order, minimized/active states, continuous Dock neighbour scaling, Dock-aligned opening and maximize transition state.

- [ ] **Step 2: Run focused tests and verify RED**

Run: `npm test -- src/shell/mission-control/mission-control.test.tsx && npx playwright test tests/e2e/desktop.spec.ts --project=chromium --grep "Dock motion|launches|geometry|Mission Control depth"`

- [ ] **Step 3: Implement perspective presentation and polish CSS**

Replace the generic maximize glyph with the real application icon, add state-aware preview material, stagger and perspective while preserving the existing button and dialog semantics.

- [ ] **Step 4: Run focused and full verification**

Run: `npm test && npm run build && npm run test:e2e -- --project=chromium`

- [ ] **Step 5: Commit**

Commit message: `feat: deepen mission control presentation`
