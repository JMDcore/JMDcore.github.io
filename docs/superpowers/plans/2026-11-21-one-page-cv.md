# One-page CV Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the CV placeholder with a polished web document preview and a real, verified one-page PDF download.

**Architecture:** Store curated CV copy in `src/content/cv.json`, consumed by both React and a ReportLab generator. `CvApp` renders the responsive document and download controls; the generated PDF is committed under `public/cv/` for Vite and mirrored under `output/pdf/` as the final artifact.

**Tech Stack:** React 19, TypeScript, CSS, JSON, ReportLab, Poppler, Vitest, Playwright

**Spec:** `docs/superpowers/specs/2026-11-21-one-page-cv-design.md`

## Global Constraints

- One Spanish A4 page with photo and active links.
- No experience, languages, phone, academic duration, or invented claims.
- Preserve all agreed wording and `Tenerife, Islas Canarias`.
- Do not add web dependencies or deploy.
- Web and PDF content must come from the same canonical JSON.

## Review Focus

- The PDF must remain exactly one page after every content change.
- The PDF asset and configured download URL must agree.
- Narrow layouts must not shrink the document into unreadable A4 scale.
- Project order must remain SpoofScope, HookShield, ClientFlow, ChangeLens.
- Links must be actionable in both the web view and PDF.

---

### Task 1: Canonical CV content

**Files:**
- Create: `src/content/cv.json`
- Modify: `src/content/types.ts`
- Modify: `src/content/portfolio.ts`
- Test: `src/content/portfolio.test.ts`

**Interfaces:**
- Produces: `CvContent` with profile, contacts, projects, skill groups, education, credential, and optional resource state.

- [ ] Add failing assertions for the agreed title, location, omitted sections, project order, and unavailable pre-generation state.
- [ ] Run the content test and confirm the expected failure.
- [ ] Add the typed canonical JSON and connect it to `portfolioContent.cv`.
- [ ] Run the content test and typecheck.
- [ ] Commit the green content task.

### Task 2: Responsive CV document viewer

**Files:**
- Modify: `src/apps/cv/CvApp.tsx`
- Modify: `src/apps/utility-apps.test.tsx`
- Modify: `src/app.css`
- Test: `tests/e2e/desktop.spec.ts`
- Test: `tests/e2e/mobile.spec.ts`

**Interfaces:**
- Consumes: `portfolioContent.cv` from Task 1.

- [ ] Add failing component tests for the document sections, omission rules, links, and disabled pre-generation download.
- [ ] Implement the semantic document preview and compact viewer toolbar.
- [ ] Add failing browser assertions for desktop A4 composition and mobile reflow.
- [ ] Implement the viewer surface, editorial page, responsive rules, focus states, and reduced-motion behavior.
- [ ] Run component tests, typecheck, and focused browser tests.
- [ ] Commit the green viewer task.

### Task 3: Generated and verified PDF

**Files:**
- Create: `scripts/generate_cv_pdf.py`
- Create: `public/cv/jose-miguel-diaz-cv.pdf`
- Create: `output/pdf/jose-miguel-diaz-cv.pdf`
- Modify: `src/content/cv.json`
- Modify: `src/content/portfolio.test.ts`
- Modify: `src/apps/utility-apps.test.tsx`

**Interfaces:**
- Consumes: canonical `src/content/cv.json` and `src/assets/jose-miguel-diaz-profile.png`.
- Produces: a one-page PDF at `/cv/jose-miguel-diaz-cv.pdf` and activates its web controls.

- [ ] Add failing assertions that the CV resource is available at the stable PDF URL.
- [ ] Implement the ReportLab generator and produce both identical PDF artifacts.
- [ ] Validate page count, extractable text, links, and file identity.
- [ ] Render the PDF to PNG, inspect it, and iterate until there are no visual defects.
- [ ] Activate the download controls and run the targeted tests.
- [ ] Run the full unit suite, typecheck, build, and affected Playwright specs.
- [ ] Commit the green PDF task.
