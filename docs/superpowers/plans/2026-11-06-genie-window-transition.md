# Genie Window Transition Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Animate minimize, close and Dock restore so each window appears to funnel into or unfold from its own application icon.

**Architecture:** A focused transition module owns target geometry, keyframes, reduced-motion detection and the Web Animations API fallback. `DesktopShell` orchestrates reducer dispatches around those animations, while `WindowLayer`, `WindowFrame` and `Dock` expose stable DOM targets without taking ownership of window state.

**Tech Stack:** React 19, TypeScript, Web Animations API, CSS `clip-path`, Vitest/Testing Library, Playwright.

**Spec:** `docs/superpowers/specs/2026-11-06-genie-window-transition-design.md`

## Global Constraints

- No canvas, WebGL, window screenshots or new animation dependency.
- Minimize targets roughly 460 ms; close is shorter; restore uses the reverse visual language.
- Existing routes, focus behavior, persistence and reducer semantics remain unchanged.
- Reduced motion and missing animation support must dispatch immediately.
- A transitioning window must ignore pointer input and reject duplicate transition requests.

## Review Focus

- Missing Dock target: the requested reducer action completes immediately instead of leaving a window stuck.
- Missing `Element.animate`: behavior remains functional in older/test browsers.
- OS or JMDCore reduced motion: no decorative transition state is introduced.
- Repeated minimize/close request: only one exit action completes for the window.
- Moved/resized viewport or magnified Dock: each action measures current rectangles rather than cached coordinates.

---

### Task 1: Genie transition engine

**Files:**
- Create: `src/shell/desktop/window-transition.ts`
- Create: `src/shell/desktop/window-transition.test.ts`

**Interfaces:**
- Consumes: DOM rectangles, `HTMLElement.animate`, `html[data-motion]`, `matchMedia`.
- Produces: `DockVector`, `calculateDockVector(windowRect, dockRect)`, `buildGenieKeyframes(kind, vector)`, `animateWindowToDock(element, dock, kind)`, and `animateWindowFromDock(element, dock)`.

- [ ] **Step 1: Write failing geometry and keyframe tests**

Test literal rectangles whose centers produce `{ x: 26, y: 476 }`. Assert minimize ends at that translation with a narrow `clipPath`, close uses the exit direction, and restore begins compressed then ends at identity.

- [ ] **Step 2: Run the focused test and verify RED**

Run: `npm test -- src/shell/desktop/window-transition.test.ts`

Expected: FAIL because `window-transition.ts` does not exist.

- [ ] **Step 3: Implement the pure transition model**

Use these signatures:

```ts
export type WindowExitKind = 'minimize' | 'close';
export interface DockVector { x: number; y: number }
export function calculateDockVector(windowRect: DOMRect, dockRect: DOMRect): DockVector;
export function buildGenieKeyframes(kind: WindowExitKind | 'restore', vector: DockVector): Keyframe[];
```

Use four tapered polygon stages. Durations are 460 ms minimize, 320 ms close and 420 ms restore.

- [ ] **Step 4: Write failing runner tests**

Assert that an exit sets `data-window-transition`, waits for a controlled `Animation.finished` promise, removes the attribute afterward, measures rectangles at call time, and resolves immediately for missing targets, missing animation support and reduced motion.

- [ ] **Step 5: Run the focused test and verify RED**

Expected: FAIL because the runner functions are missing.

- [ ] **Step 6: Implement the transition runners**

Use these signatures:

```ts
export function prefersReducedWindowMotion(): boolean;
export async function animateWindowToDock(
  element: HTMLElement | null,
  dock: HTMLElement | null,
  kind: WindowExitKind,
): Promise<void>;
export async function animateWindowFromDock(
  element: HTMLElement | null,
  dock: HTMLElement | null,
): Promise<void>;
```

Always remove transient attributes in `finally`; treat rejected/cancelled animations as completed visual decoration.

- [ ] **Step 7: Run focused tests and commit**

Run: `npm test -- src/shell/desktop/window-transition.test.ts`

Expected: PASS.

Commit: `feat: add genie window transition engine`

---

### Task 2: Window lifecycle orchestration

**Files:**
- Modify: `src/shell/desktop/DesktopShell.tsx`
- Modify: `src/shell/desktop/WindowLayer.tsx`
- Modify: `src/shell/desktop/WindowFrame.tsx`
- Modify: `src/shell/desktop/Dock.tsx`
- Modify: `src/shell/desktop/desktop-shell.test.tsx`

**Interfaces:**
- Consumes: Task 1 transition runners and the existing `WindowAction` reducer contract.
- Produces: transition-aware minimize/close commands shared by titlebar controls and the Ventana menu; stable `[data-dock-app]` and `[data-window-id]` targets.

- [ ] **Step 1: Write failing lifecycle tests**

Add real-shell tests proving: minimize keeps Perfil visible until `Animation.finished`, close keeps it attached until completion, a second request does not create a second animation, and reduced motion minimizes immediately without calling `animate`.

- [ ] **Step 2: Run the desktop shell test and verify RED**

Run: `npm test -- src/shell/desktop/desktop-shell.test.tsx`

Expected: FAIL because current handlers dispatch immediately.

- [ ] **Step 3: Add stable Dock and frame targets**

Add `data-dock-app={appId}` to Dock buttons and reflect the active transition kind on the existing frame through Task 1's runner attribute. Do not change accessible names.

- [ ] **Step 4: Implement transition-aware exit commands in `DesktopShell`**

Keep a `Set<string>` lock in a ref. Both menu actions and `WindowFrame` callbacks call one async exit function; dispatch `minimize` or `close` only after the animation resolves, then release the lock.

- [ ] **Step 5: Implement Dock restore animation**

When `handleDockAppClick` sees a minimized window, dispatch `restore`, wait for the next animation frame, re-query live frame/icon nodes, and run `animateWindowFromDock`. Opening or merely focusing an app remains unchanged.

- [ ] **Step 6: Run component tests, typecheck and commit**

Run: `npm test -- src/shell/desktop/desktop-shell.test.tsx && npm run typecheck`

Expected: PASS.

Commit: `feat: connect genie motion to window lifecycle`

---

### Task 3: Visual states and browser verification

**Files:**
- Modify: `src/app.css`
- Modify: `tests/e2e/desktop.spec.ts`
- Modify: `tests/e2e/accessibility.spec.ts`

**Interfaces:**
- Consumes: Task 1's `data-window-transition` state and Task 2's stable DOM targets.
- Produces: non-interactive rendering state during motion and end-to-end coverage of minimize/restore/reduced-motion behavior.

- [ ] **Step 1: Write the failing browser scenario**

Assert that minimizing Perfil exposes `data-window-transition="minimize"` while it is still visible, becomes hidden after the transition, and unfolds after clicking `[data-dock-app="profile"]`. Add a reduced-motion case asserting no transition attribute appears.

- [ ] **Step 2: Run the focused Playwright tests and verify RED**

Run: `npx playwright test tests/e2e/desktop.spec.ts tests/e2e/accessibility.spec.ts --project=chromium --grep "Genie"`

Expected: FAIL because the browser-visible transition contract is absent.

- [ ] **Step 3: Add transition-state CSS**

While `[data-window-transition]` is present, disable pointer events, promote the surface to its own compositing layer and prevent competing CSS focus transforms. Preserve the global reduced-motion override.

- [ ] **Step 4: Run focused browser tests**

Run the Step 2 command.

Expected: PASS with no Axe violations in the restored window/Dock state.

- [ ] **Step 5: Run full verification and commit**

Run: `npm test && npm run build && npm run test:e2e -- --project=chromium`

Expected: all unit/component tests, production build and all browser tests pass.

Commit: `feat: polish genie transition states`
