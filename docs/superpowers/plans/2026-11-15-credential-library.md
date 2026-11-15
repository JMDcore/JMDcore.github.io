# Credential Library Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current static Academy credential row with the approved scalable Cover Flow credential library using only real portfolio data.

**Architecture:** Extend the central credential content model with presentation-neutral image, date, and description fields. Render the library as a stateful React component in `AcademyApp.tsx`; CSS owns layout and motion, while React owns selection and input handling. Keep the single-credential state free of redundant navigation controls while retaining the same data-driven structure for future additions.

**Tech Stack:** React 19, TypeScript, CSS, Testing Library, Vitest

**Spec:** `docs/superpowers/specs/2026-11-15-credential-library-design.md`

## Global Constraints

- Publish only the single real Google Skills credential currently present in `portfolioContent`.
- Do not add dependencies or deploy the website.
- The official badge and verification control must both use the public Google Skills URL.
- Honor `prefers-reduced-motion` and preserve keyboard accessibility.

## Review Focus

- A single credential must not render misleading next/previous controls.
- Wheel and drag handlers must not change selection when only one credential exists.
- The badge link must open verification without triggering card selection.
- Reduced-motion mode must remove carousel and hover transitions.
- Narrow layouts must keep the badge, title, metadata, and verification action readable.

---

### Task 1: Credential content model and official badge

**Files:**
- Modify: `src/content/types.ts`
- Modify: `src/content/portfolio.ts`
- Create: `src/assets/credentials/google-generative-ai-intro.png`
- Test: `src/content/portfolio.test.ts`

**Interfaces:**
- Produces: `Credential.description`, `Credential.completedAt`, `Credential.image`, and `Credential.imageAlt`.

- [ ] Add failing content assertions for the real credential metadata and official local badge.
- [ ] Run `npm test -- src/content/portfolio.test.ts` and confirm failure.
- [ ] Extend `Credential` and populate the Google Skills record with the approved content.
- [ ] Run the targeted content test and confirm it passes.

### Task 2: Interactive credential library

**Files:**
- Modify: `src/apps/academy/AcademyApp.tsx`
- Test: `src/apps/primary-apps.test.tsx`

**Interfaces:**
- Consumes: `portfolioContent.credentials` with the fields produced by Task 1.
- Produces: accessible credential selection, badge verification link, compact detail, and conditional navigation.

- [ ] Add failing tests for the official badge link, compact real metadata, and hidden single-item navigation.
- [ ] Run the Academy-focused test and confirm failure.
- [ ] Implement selection state and input handlers without adding fake credentials.
- [ ] Run the Academy-focused test and confirm it passes.

### Task 3: Approved Cover Flow presentation

**Files:**
- Modify: `src/app.css`
- Test: `tests/e2e/desktop.spec.ts`
- Test: `tests/e2e/mobile.spec.ts`

**Interfaces:**
- Consumes: Academy class names and selection state from Task 2.

- [ ] Add focused browser assertions that the Academy view fits desktop and mobile layouts.
- [ ] Implement the Cover Flow stage, official badge emphasis, magnetic hover, compact detail, responsive rules, and reduced-motion fallback.
- [ ] Run the targeted unit tests, `npm run typecheck`, and the affected Playwright specs.
- [ ] Run `npm run build` and confirm the production build succeeds.

