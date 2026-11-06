# JMDCore OS Visual System Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the prototype-like desktop presentation with large layered windows, a bespoke Crystal icon family, coordinated motion, and fully functional macOS-style menus.

**Architecture:** Keep the existing window store and routing as the source of truth. Add a reusable SVG `AppIcon`, a focused `DesktopMenuBar`, and new CSS motion primitives; menu commands call existing store actions rather than duplicating state.

**Tech Stack:** React 19, TypeScript, Zustand, react-rnd, Vitest, Testing Library, Playwright, CSS/SVG.

**Spec:** `docs/superpowers/specs/2026-11-06-visual-system-polish-design.md`

## Global Constraints

- Work only in the existing local worktree; no deploy, push, merge, or live-domain changes.
- Do not add unverified portfolio content.
- Do not use Apple-owned icon assets or a generic icon pack for application icons.
- Preserve mobile behavior, keyboard operation, axe compliance, and reduced-motion behavior.
- Keep the existing React/Zustand architecture and avoid new dependencies.

## Review Focus

- Persisted geometry from the previous layout must not hide the new large-window composition.
- Menu actions must target the currently focused window and remain disabled without one.
- Escape and outside-click closing must not leave focus inside a removed menu.
- SVG gradient IDs must be unique when many icons render together.
- Reduced-motion mode must eliminate new ambient and entrance animations.

---

### Task 1: Large layered desktop composition

**Files:**
- Modify: `src/window-manager/defaults.ts`
- Modify: `src/window-manager/persistence.ts`
- Modify: `src/apps/registry.ts`
- Test: `src/window-manager/window-manager.test.ts`

**Interfaces:**
- Consumes: existing `createInitialDesktopState`, `defaultGeometryForApp`, and geometry persistence format.
- Produces: the same public interfaces with new responsive geometry and persistence version 2.

- [ ] **Step 1: Write failing geometry and migration tests**

Assert at 1440 × 900 that Perfil is at least 65% of viewport width and 70% of height, Proyectos overlaps Perfil while exposing a distinct origin, and version-1 stored geometry is ignored.

- [ ] **Step 2: Run the focused test and verify RED**

Run: `npm test -- src/window-manager/window-manager.test.ts`
Expected: FAIL because the current windows are smaller and persistence version 1 is accepted.

- [ ] **Step 3: Implement responsive large defaults and bump persistence**

Use viewport-derived positions and bounded sizes. Increase app default sizes consistently and invalidate only the old geometry schema.

- [ ] **Step 4: Run the focused test and verify GREEN**

Run: `npm test -- src/window-manager/window-manager.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

Run: `git add src/window-manager src/apps/registry.ts && git commit -m "feat: compose larger layered desktop windows"`

### Task 2: Bespoke Crystal application icons

**Files:**
- Create: `src/design-system/AppIcon.tsx`
- Create: `src/design-system/app-icon.test.tsx`
- Modify: `src/shell/desktop/Dock.tsx`
- Modify: `src/shell/mobile/MobileHome.tsx`
- Modify: `src/app.css`

**Interfaces:**
- Consumes: `AppId` and the special `mission` system icon ID.
- Produces: `AppIcon({ iconId, size? })` with unique SVG paint-server IDs.

- [ ] **Step 1: Write the failing icon-system test**

Render all application icons together and assert every icon is present, decorative, and all gradient/filter IDs are unique; assert Dock and mobile buttons keep their accessible names.

- [ ] **Step 2: Run the focused tests and verify RED**

Run: `npm test -- src/design-system/app-icon.test.tsx src/shell/mobile/mobile-shell.test.tsx`
Expected: FAIL because `AppIcon` does not exist.

- [ ] **Step 3: Implement and integrate the SVG family**

Create original layered glyphs for every application and Mission Control, replace the Lucide application glyph maps, and add shared Crystal depth/magnification styling.

- [ ] **Step 4: Run focused tests and verify GREEN**

Run: `npm test -- src/design-system/app-icon.test.tsx src/shell/mobile/mobile-shell.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

Run: `git add src/design-system src/shell/desktop/Dock.tsx src/shell/mobile/MobileHome.tsx src/app.css && git commit -m "feat: introduce crystal application icon system"`

### Task 3: Functional menu bar and coordinated motion

**Files:**
- Create: `src/shell/desktop/DesktopMenuBar.tsx`
- Modify: `src/shell/desktop/TopBar.tsx`
- Modify: `src/shell/desktop/DesktopShell.tsx`
- Modify: `src/shell/desktop/WindowFrame.tsx`
- Modify: `src/shell/desktop/desktop-shell.test.tsx`
- Modify: `src/app.css`
- Modify: `tests/e2e/desktop.spec.ts`
- Modify: `tests/e2e/accessibility.spec.ts`

**Interfaces:**
- Consumes: focused `WindowInstance`, window-store dispatch/reset methods, Spotlight, Mission Control, tour, and route activation.
- Produces: accessible Archivo/Ventana/Ayuda menus and CSS state hooks for window/dock/background motion.

- [ ] **Step 1: Write failing menu behavior tests**

Cover opening each menu; reset restoring the initial three-window composition; minimize/maximize/close targeting the focused window; Help opening Contact and starting the tour; Escape closing and restoring focus.

- [ ] **Step 2: Run the focused test and verify RED**

Run: `npm test -- src/shell/desktop/desktop-shell.test.tsx`
Expected: FAIL because the menu labels are inert spans.

- [ ] **Step 3: Implement menu commands and motion state hooks**

Add `DesktopMenuBar`, pass real commands from `DesktopShell`, expose maximized/app state classes from `WindowFrame`, and implement menu/window/dock/aurora motion with reduced-motion overrides.

- [ ] **Step 4: Run the focused test and verify GREEN**

Run: `npm test -- src/shell/desktop/desktop-shell.test.tsx`
Expected: PASS.

- [ ] **Step 5: Run complete verification**

Run: `npm test -- --reporter=dot`
Expected: all unit/component tests PASS.

Run: `npm run typecheck`
Expected: exit 0.

Run: `npm run build`
Expected: exit 0.

Run: `npx playwright test tests/e2e/desktop.spec.ts tests/e2e/mobile.spec.ts tests/e2e/accessibility.spec.ts --project=chromium`
Expected: all selected browser tests PASS with no axe violations.

- [ ] **Step 6: Commit**

Run: `git add src/shell/desktop src/app.css tests/e2e && git commit -m "feat: activate desktop menus and motion system"`
