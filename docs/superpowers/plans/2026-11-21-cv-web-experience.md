# CV Web Experience Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the A4/PDF CV preview with a polished, responsive, web-native professional profile application.

**Architecture:** `CvApp` continues to consume the canonical `portfolioContent.cv` data, but renders a full-window editorial interface. Its styles remain scoped in `src/app.css`; component and Playwright tests pin the semantic structure, omission of PDF UI, responsive composition, and overflow behavior.

**Tech Stack:** React 19, TypeScript, CSS, Vitest, Testing Library, Playwright

**Spec:** `docs/superpowers/specs/2026-11-21-cv-web-experience-design.md`

## Global Constraints

- Spanish only and local-only; do not deploy.
- Preserve approved real content and project order.
- Remove PDF generation, download UI, and A4 document styling.
- Do not add dependencies or invent professional claims.
- Body copy remains readable and the view has no horizontal overflow.

## Review Focus

- A narrow restored window must reflow like the mobile view rather than clipping.
- The project showcase must preserve SpoofScope, HookShield, ClientFlow, ChangeLens order.
- Project and contact links must remain actionable.
- Motion must be disabled by the existing reduced-motion modes.
- The app must not expose stale PDF wording or controls.

---

### Task 1: Native professional profile application

**Files:**
- Modify: `src/apps/cv/CvApp.tsx`
- Modify: `src/app.css`
- Modify: `src/apps/utility-apps.test.tsx`
- Modify: `tests/e2e/desktop.spec.ts`
- Modify: `tests/e2e/mobile.spec.ts`
- Modify: `src/content/cv.json`
- Modify: `src/content/portfolio.test.ts`
- Delete: `scripts/generate_cv_pdf.py`
- Delete: `public/cv/jose-miguel-diaz-cv.pdf`
- Delete: `output/pdf/jose-miguel-diaz-cv.pdf`

**Interfaces:**
- Consumes: `portfolioContent.cv: CvContent`.
- Produces: a semantic `.cv-web` application labelled `Perfil profesional de José Miguel Díaz`.

- [ ] Replace the component assertions with a failing test for the native profile region, project order, real links, and absence of PDF/document UI.
- [ ] Replace the CV Playwright assertions with failing desktop and mobile checks for the new hero/content composition and overflow containment.
- [ ] Run the targeted component and browser tests and confirm they fail for the old A4 implementation.
- [ ] Remove the generated PDF state and assets; render the new semantic application from the existing canonical content.
- [ ] Replace the A4 CSS with the responsive editorial layout, project-specific accents, hover/focus treatment, and reduced-motion-safe entrance motion.
- [ ] Run the targeted tests, typecheck, build, and visually inspect desktop and mobile previews.
- [ ] Run the full unit suite and affected Playwright specs, then commit the completed web experience.
