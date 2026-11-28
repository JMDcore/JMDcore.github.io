# Portfolio App Pruning Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reduce the portfolio to six intentional applications and remove the four redundant views without changing the approved initial desktop.

**Architecture:** `APP_REGISTRY` remains the source of truth for navigation, dock, and mobile surfaces. Remove retired application IDs and renderers, then delete their dedicated CSS and components while preserving shared portfolio content.

**Tech Stack:** React 19, TypeScript, Vitest, Vite

**Spec:** `docs/superpowers/specs/2026-11-28-portfolio-app-pruning-design.md`

## Global Constraints

- Keep only Perfil, Proyectos, Academy, Terminal, Contacto, and Ajustes as public applications.
- Preserve the existing initial desktop composition.
- Do not deploy.
- Preserve shared portfolio content used by retained surfaces.

## Review Focus

- Old hashes for retired apps must resolve to home instead of crashing.
- Desktop and mobile must expose exactly the six curated applications.
- Terminal `open` must reject retired app IDs and `ls` must list only retained apps.
- Resetting the desktop must still restore Perfil, Proyectos, and Academy.
- The production bundle must contain no retired renderer imports or styles.

---

### Task 1: Remove redundant applications

**Files:**
- Modify: `src/apps/registry.ts`
- Modify: `src/shell/desktop/WindowLayer.tsx`
- Modify: `src/shell/mobile/MobileAppView.tsx`
- Modify: `src/design-system/AppIcon.tsx`
- Modify: `src/apps/terminal/commands.ts`
- Modify: `src/app.css`
- Modify: affected tests under `src/`
- Delete: `src/apps/monitor/SystemMonitorApp.tsx`
- Delete: `src/apps/finder/FinderApp.tsx`
- Delete: `src/apps/timeline/TimelineApp.tsx`
- Delete: `src/apps/cv/CvApp.tsx`

**Interfaces:**
- Consumes: `APP_REGISTRY`, `AppId`, and registry-driven desktop/mobile navigation.
- Produces: a six-app registry and matching desktop/mobile/terminal behavior.

- [x] **Step 1: Write failing tests for the six-app surface and retired routes**

Assert that desktop/mobile expose six apps, the four retired dock entries are absent, old hashes resolve home, and Terminal rejects `open monitor` while `ls` omits retired directories.

- [x] **Step 2: Run targeted tests and verify they fail for the existing ten-app registry**

Run: `npm test -- --run src/shell/desktop/desktop-shell.test.tsx src/shell/mobile/mobile-shell.test.tsx src/routing/portfolio-route.test.ts src/apps/utility-apps.test.tsx`

- [x] **Step 3: Remove retired IDs, renderers, icons, components, tests, and CSS**

Keep shared `portfolioContent.cv` and `portfolioContent.timeline` data because retained surfaces still consume them.

- [x] **Step 4: Run targeted and full verification**

Run: `npm test`

Run: `npm run build`

- [x] **Step 5: Commit**

Commit message: `refactor: focus portfolio on core applications`
