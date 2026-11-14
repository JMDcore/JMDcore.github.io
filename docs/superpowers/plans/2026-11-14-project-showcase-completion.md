# Project Showcase Completion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Complete distinct showcases for HookShield and ChangeLens and move HookShield into the second catalog position.

**Architecture:** Keep `portfolioContent.projects` as the single source of truth for order and content. Add two explicit rendering branches in `ProjectsApp` and project-scoped CSS variants, preserving the shared detail sections below.

**Tech Stack:** React, TypeScript, CSS, Vitest, Testing Library

**Spec:** `docs/superpowers/specs/2026-11-14-project-showcase-completion-design.md`

## Global Constraints

- No deployment or remote publication.
- Preserve real screenshots, repository URLs, copy, evidence, and stacks.
- Keep SpoofScope and ClientFlow showcases unchanged.
- Final order: SpoofScope, HookShield, ClientFlow, ChangeLens.

## Review Focus

- Catalog numbering follows the new order in both sidebar and detail metadata.
- Each dedicated showcase contains the correct real image and capability list.
- Branch selection does not cause one project's treatment to appear for another.
- Mobile layouts remain readable without horizontal overflow.
- Existing focus and navigation behavior remains untouched.

---

### Task 1: Reorder the catalog

**Files:**
- Modify: `src/content/portfolio.ts`
- Modify: `src/apps/primary-apps.test.tsx`

**Interfaces:**
- Produces: `portfolioContent.projects` in the final shared order.
- Consumes: Existing route IDs and project records without changing their fields.

- [ ] Add a failing test asserting the sidebar order and HookShield position `02`.
- [ ] Run the targeted test and confirm the old ordering fails.
- [ ] Move the complete HookShield record to the second array position.
- [ ] Run the targeted test and confirm it passes.

### Task 2: Add HookShield and ChangeLens showcases

**Files:**
- Modify: `src/apps/projects/ProjectsApp.tsx`
- Modify: `src/app.css`
- Modify: `src/apps/primary-apps.test.tsx`

**Interfaces:**
- Consumes: `Project.identity.signals`, `Project.evidence`, `Project.image`, and existing icon mapping.
- Produces: Regions named `Presentación destacada de HookShield` and `Presentación destacada de ChangeLens`.

- [ ] Add failing tests for both dedicated regions, their real images, and named capability lists.
- [ ] Run the targeted tests and confirm both fail because the regions do not exist.
- [ ] Add the two project-specific render branches with accessible regions and lists.
- [ ] Add scoped desktop and mobile styling for the security-console and observation-sheet treatments.
- [ ] Run the targeted tests and confirm they pass.

### Task 3: Verify and preserve locally

**Files:**
- Verify all modified source, test, spec, and plan files.

**Interfaces:**
- Consumes: Completed catalog and showcase variants.
- Produces: A local-only commit on `feat/jmdcore-os-local`.

- [ ] Inspect both project routes in the local browser at desktop size.
- [ ] Run `npm test`.
- [ ] Run `npm run build`.
- [ ] Run `git diff --check` and inspect the final diff.
- [ ] Commit the verified change locally without pushing or deploying.
