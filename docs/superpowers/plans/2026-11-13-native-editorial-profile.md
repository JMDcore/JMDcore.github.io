# Native Editorial Profile Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement the approved native-editorial Profile inside the local JMDCore OS prototype.

**Architecture:** Keep `portfolioContent` as the single source of truth, reshape `ProfileApp` into a native sidebar plus editorial main pane, and replace only Profile-specific CSS. The desktop/window shell and all other apps remain unchanged.

**Tech Stack:** React 19, TypeScript, CSS, Vitest, Testing Library, Lucide React

**Spec:** `docs/superpowers/specs/2026-11-13-native-editorial-profile-design.md`

## Global Constraints

- Local prototype only; do not deploy, push or merge.
- Spanish-only public copy.
- No new dependencies, invented metrics or unverified claims.
- Preserve verified GitHub, LinkedIn and email destinations.
- Do not modify the desktop shell, window manager, Dock, menus or other apps.

## Review Focus

- Long Spanish copy must wrap without horizontal overflow in a small desktop window; cover through Profile DOM structure and responsive CSS inspection.
- All five focus areas must remain visible without hover; assert their rendered text in the Profile component test.
- External professional links must keep their verified destinations; assert GitHub, LinkedIn and mailto hrefs.
- The old evidence metrics must be absent; assert their removal in the Profile component test.
- Mobile application layout must stack sidebar and main content; cover with the existing mobile breakpoint rules and targeted browser verification.

---

### Task 1: Approved profile content

**Files:**
- Modify: `src/content/portfolio.ts`
- Modify: `src/content/portfolio.test.ts`

**Interfaces:**
- Consumes: existing `PortfolioContent.profile` shape from `src/content/types.ts`
- Produces: approved `profile.role`, `profile.headline`, `profile.summary`, `profile.currentStatus` and five-item `profile.focus`

- [ ] **Step 1: Write the failing content assertions**

Assert the exact approved headline, the exact current status and all five focus items in `src/content/portfolio.test.ts`.

- [ ] **Step 2: Run the content test and verify it fails**

Run: `npm test -- src/content/portfolio.test.ts`

Expected: FAIL because the current headline, status and focus list still use the earlier copy.

- [ ] **Step 3: Update the Profile record**

Replace only the approved fields in `src/content/portfolio.ts`; keep the university, contact data, project catalog and other content unchanged.

- [ ] **Step 4: Run the content test and verify it passes**

Run: `npm test -- src/content/portfolio.test.ts`

Expected: PASS.

### Task 2: Native editorial Profile UI

**Files:**
- Modify: `src/apps/profile/ProfileApp.tsx`
- Modify: `src/apps/primary-apps.test.tsx`
- Modify: `src/app.css`

**Interfaces:**
- Consumes: approved `portfolioContent.profile` and `portfolioContent.contact`
- Produces: accessible `.profile-app__sidebar` and `.profile-app__main` layout with focus, status and professional links

- [ ] **Step 1: Write the failing Profile component assertions**

Update the Profile test to assert the approved headline, all five focus areas, verified GitHub/LinkedIn/mailto links, and absence of `3 proyectos`, `4 capacidades` and `1 credencial verificada`.

- [ ] **Step 2: Run the targeted component test and verify it fails**

Run: `npm test -- src/apps/primary-apps.test.tsx`

Expected: FAIL because the new copy and structure are not rendered and old evidence metrics remain.

- [ ] **Step 3: Reshape `ProfileApp`**

Render a semantic sidebar identity/navigation block and an editorial main pane. Map the five focus entries as visible list items, render the approved current status, and retain GitHub, LinkedIn and email anchors with their existing icons and accessible names.

- [ ] **Step 4: Replace Profile-specific styles**

In `src/app.css`, remove Profile's radial glow, rotated gradient identity, evidence pills, capability cards and detached education/now sections. Add restrained native surfaces, dividers, editorial typography, two-column metadata and breakpoints that stack cleanly in the existing mobile shell.

- [ ] **Step 5: Run targeted tests and type checking**

Run: `npm test -- src/content/portfolio.test.ts src/apps/primary-apps.test.tsx`

Run: `npm run typecheck`

Expected: both commands PASS.

- [ ] **Step 6: Verify the local Profile visually**

Open the local preview, launch Profile at a desktop viewport and the existing mobile shell width, and confirm the native editorial hierarchy, wrapping, link visibility and absence of horizontal overflow.

