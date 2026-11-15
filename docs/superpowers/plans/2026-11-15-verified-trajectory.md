# Verified Trajectory Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the minimal Timeline list with a verified, scalable trajectory connecting education, credentials, and real projects.

**Architecture:** Enrich the central timeline content model with evidence labels and optional internal or external destinations. `TimelineApp` derives summary counts and renders the reverse-chronological activity log; the existing router and window store own internal project navigation, while CSS owns the two-sided composition and motion.

**Tech Stack:** React 19, TypeScript, CSS, Testing Library, Vitest, Playwright

**Spec:** `docs/superpowers/specs/2026-11-15-verified-trajectory-design.md`

## Global Constraints

- Use only verified education, credential, and repository facts.
- Do not add dependencies or deploy the website.
- Project actions navigate to existing project routes; credential verification remains external.
- Preserve keyboard accessibility, narrow-window usability, and reduced motion.

## Review Focus

- A project action must activate the Projects window on desktop as well as update the route.
- Entries sharing a date must preserve the intended deterministic order.
- Optional actions must not produce empty controls.
- The two-column layout must collapse without horizontal overflow.
- Future entry counts must update the summary without manual copy changes.

---

### Task 1: Verified trajectory content

**Files:**
- Modify: `src/content/types.ts`
- Modify: `src/content/portfolio.ts`
- Test: `src/content/portfolio.test.ts`

**Interfaces:**
- Produces: `TimelineEntry.evidence`, `TimelineEntry.projectId?`, and `TimelineEntry.verificationUrl?`.

- [ ] Add failing assertions that every real project has exactly one trajectory entry, project references resolve, and the credential exposes its verification URL.
- [ ] Run `npm test -- src/content/portfolio.test.ts` and confirm the expected failure.
- [ ] Extend `TimelineEntry` and populate the six verified milestones in reverse-sortable order.
- [ ] Run the targeted content test and confirm it passes.
- [ ] Commit the green content task.

### Task 2: Editorial system activity log

**Files:**
- Modify: `src/apps/timeline/TimelineApp.tsx`
- Modify: `src/apps/utility-apps.test.tsx`
- Modify: `src/app.css`
- Modify: `tests/e2e/desktop.spec.ts`
- Modify: `tests/e2e/mobile.spec.ts`

**Interfaces:**
- Consumes: enriched `TimelineEntry` records from Task 1.

- [ ] Add failing component tests for derived counts, deterministic order, evidence labels, and internal project navigation.
- [ ] Run the Timeline-focused component tests and confirm the expected failure.
- [ ] Implement the semantic Timeline component and project/credential actions.
- [ ] Run the component tests and confirm they pass.
- [ ] Add failing browser assertions for alternating desktop cards and contained mobile layout.
- [ ] Run the focused Playwright tests and confirm the expected failure.
- [ ] Implement the editorial rail, kind-specific styling, hover, staggered entrance, responsive layout, and reduced-motion behavior.
- [ ] Run the targeted tests, `npm run typecheck`, affected Playwright specs, and `npm run build`.
- [ ] Commit the green presentation task.
