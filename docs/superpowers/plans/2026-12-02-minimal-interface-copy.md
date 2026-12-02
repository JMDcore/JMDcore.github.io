# Minimal Interface Copy Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace slogan-like interface copy with concise, factual Spanish text.

**Architecture:** Keep the existing components and layout. Change only content values and visible labels, removing the unused profile quote field and duplicated availability copy.

**Tech Stack:** React, TypeScript, Vitest, Testing Library, Playwright

**Spec:** `docs/superpowers/specs/2026-12-02-minimal-interface-copy-design.md`

## Global Constraints

- Preserve technical project details, links, routes and accessible interaction names.
- Do not redesign layouts or add dependencies.
- Visible copy must be factual, concise and free of slogans.

## Review Focus

- Perfil must not retain the removed quote or opportunity-led availability copy.
- Accessible headings must remain unique after shortening labels.
- Project-specific layouts must keep their identity without promotional phrasing.
- Mobile and desktop must use the same shortened profile headline.
- Existing routes and external links must remain unchanged.

---

### Task 1: Profile and utility copy

**Files:**
- Modify: `src/content/types.ts`
- Modify: `src/content/portfolio.ts`
- Modify: `src/apps/profile/ProfileApp.tsx`
- Modify: `src/apps/contact/ContactApp.tsx`
- Modify: `src/apps/settings/SettingsApp.tsx`
- Modify: `src/shell/mission-control/MissionControl.tsx`
- Modify: `src/shell/mobile/MobileHome.tsx`
- Test: `src/content/portfolio.test.ts`
- Test: `src/apps/primary-apps.test.tsx`
- Test: `src/apps/utility-apps.test.tsx`
- Test: `src/shell/mission-control/mission-control.test.tsx`
- Test: `src/shell/mobile/mobile-shell.test.tsx`

**Interfaces:**
- Consumes: existing `PortfolioContent` and application components.
- Produces: concise interface copy with no `profile.quote` field.

- [ ] Update assertions for the concise copy and removed phrases.
- [ ] Run targeted tests and confirm they fail for the old copy.
- [ ] Apply the minimal content and component changes.
- [ ] Run targeted tests and confirm they pass.

### Task 2: Project presentation copy

**Files:**
- Modify: `src/content/types.ts`
- Modify: `src/content/portfolio.ts`
- Modify: `src/apps/projects/ProjectsApp.tsx`
- Test: `src/content/portfolio.test.ts`
- Test: `src/apps/primary-apps.test.tsx`
- Test: `tests/e2e/desktop.spec.ts`

**Interfaces:**
- Consumes: existing project catalog and project-specific presentation branches.
- Produces: factual project labels while preserving summaries, evidence and stacks.

- [ ] Add assertions for concise project presentation labels and removed identity slogans.
- [ ] Run targeted tests and confirm they fail for the old copy.
- [ ] Replace the promotional labels and remove the identity description field.
- [ ] Run unit, build and browser verification.
