# Guided Portfolio Story Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Strengthen the verified portfolio narrative and add a user-controlled guided tour across the real JMDCore OS applications.

**Architecture:** Keep the portfolio data source unchanged and derive evidence counts in the consuming views. Add a small tour domain module and an accessible controlled dialog at `PortfolioShell`, then pass start callbacks into the desktop and mobile shells while using the existing router and window store for each step.

**Tech Stack:** React 19, TypeScript, Zustand, React Router hash navigation, Vitest, Testing Library, Playwright, CSS.

**Spec:** `docs/superpowers/specs/2026-11-06-guided-portfolio-story-design.md`

## Global Constraints

- Local-only; do not deploy, publish, merge, or modify `jmdcore.com`.
- Spanish copy only.
- Do not add unverified experience, outcomes, credentials, dates, or links.
- The tour is opt-in, cancelable, keyboard accessible, and compatible with reduced motion.
- Reuse existing applications, routes, and window-manager actions.

## Review Focus

- Closing with Escape must restore focus without leaving an inert shell.
- Project steps must deep-link to the intended project on desktop and mobile.
- Starting the tour from mobile must not strand the visitor inside an app after closing it.
- Repeated start/close cycles must reset to the first step.
- Missing optional repository URLs must render an honest non-link status.

---

### Task 1: Evidence-led profile and project cases

**Files:**
- Modify: `src/apps/profile/ProfileApp.tsx`
- Modify: `src/apps/projects/ProjectsApp.tsx`
- Modify: `src/app.css`
- Test: `src/apps/primary-apps.test.tsx`

**Interfaces:**
- Consumes: `portfolioContent.projects`, `portfolioContent.capabilities`, `portfolioContent.credentials`, and each existing `Project` field.
- Produces: visible derived evidence counts and honest project case-study metadata; no new content schema.

- [ ] **Step 1: Write failing component tests**

Add tests that assert Perfil exposes the literal derived values `3 proyectos`, `4 capacidades`, and `1 credencial verificada`; and that ChangeLens shows `Proyecto 02 de 03`, an Arquitectura label, and a non-link repository status.

- [ ] **Step 2: Run the focused tests and verify RED**

Run: `npm test -- src/apps/primary-apps.test.tsx`
Expected: FAIL because the evidence strip and project case metadata do not exist.

- [ ] **Step 3: Implement the minimal accessible markup and styling**

Derive counts directly from the content arrays. Present project position, problem, solution, architecture and repository availability without adding claims or URLs.

- [ ] **Step 4: Run the focused tests and verify GREEN**

Run: `npm test -- src/apps/primary-apps.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

Run: `git add src/apps/profile/ProfileApp.tsx src/apps/projects/ProjectsApp.tsx src/apps/primary-apps.test.tsx src/app.css && git commit -m "feat: strengthen verified portfolio story"`

### Task 2: Guided tour domain and dialog

**Files:**
- Create: `src/tour/tour-steps.ts`
- Create: `src/tour/GuidedTour.tsx`
- Create: `src/tour/guided-tour.test.tsx`
- Modify: `src/app.css`

**Interfaces:**
- Consumes: `navigateToRoute`, `useWindowStore`, `PortfolioRoute`, and `AppId`.
- Produces: `GuidedTour({ open, onClose, returnFocusRef })` and ordered tour step definitions.

- [ ] **Step 1: Write failing tour behavior tests**

Cover: first-step reset on reopen; Next opens/focuses Perfil then deep-links ClientFlow; Escape closes and restores trigger focus; final step exposes the verified mailto action.

- [ ] **Step 2: Run the focused tests and verify RED**

Run: `npm test -- src/tour/guided-tour.test.tsx`
Expected: FAIL because the tour modules do not exist.

- [ ] **Step 3: Implement the tour domain and accessible dialog**

Use five literal Spanish steps. Activate the existing route and window action on step changes. Manage Escape and focus restoration inside the component; avoid timers and autoplay.

- [ ] **Step 4: Run the focused tests and verify GREEN**

Run: `npm test -- src/tour/guided-tour.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

Run: `git add src/tour src/app.css && git commit -m "feat: add guided portfolio tour"`

### Task 3: Desktop and mobile tour entry points

**Files:**
- Modify: `src/shell/PortfolioShell.tsx`
- Modify: `src/shell/desktop/DesktopShell.tsx`
- Modify: `src/shell/desktop/TopBar.tsx`
- Modify: `src/shell/mobile/MobileShell.tsx`
- Modify: `src/shell/mobile/MobileHome.tsx`
- Modify: `src/shell/desktop/desktop-shell.test.tsx`
- Modify: `src/shell/mobile/mobile-shell.test.tsx`
- Modify: `tests/e2e/desktop.spec.ts`
- Modify: `tests/e2e/mobile.spec.ts`
- Modify: `src/app.css`

**Interfaces:**
- Consumes: `GuidedTour` and its controlled open/close interface from Task 2.
- Produces: `Descubrir JMDCore` entry points in desktop and mobile with a shared shell-owned tour state.

- [ ] **Step 1: Write failing shell tests**

Assert both desktop and mobile entry points open the named tour dialog; add E2E coverage for advancing into ClientFlow and closing back to an operable shell.

- [ ] **Step 2: Run component tests and verify RED**

Run: `npm test -- src/shell/desktop/desktop-shell.test.tsx src/shell/mobile/mobile-shell.test.tsx`
Expected: FAIL because the entry points are absent.

- [ ] **Step 3: Wire the controlled tour through both shells**

Keep state in `PortfolioShell`, retain the activating element in a ref, render `GuidedTour` above both responsive shells, and make underlying surfaces inert while the dialog is open.

- [ ] **Step 4: Run component tests and verify GREEN**

Run: `npm test -- src/shell/desktop/desktop-shell.test.tsx src/shell/mobile/mobile-shell.test.tsx`
Expected: PASS.

- [ ] **Step 5: Run the complete verification set**

Run: `npm test -- --reporter=dot`
Expected: all unit/component tests PASS.

Run: `npm run typecheck`
Expected: exit 0.

Run: `npm run build`
Expected: exit 0 and `dist/` generated.

Run: `npx playwright test tests/e2e/desktop.spec.ts tests/e2e/mobile.spec.ts tests/e2e/accessibility.spec.ts --project=chromium`
Expected: all selected browser tests PASS with no accessibility violations.

- [ ] **Step 6: Commit**

Run: `git add src/shell src/app.css tests/e2e && git commit -m "feat: integrate guided tour across responsive shell"`
