# JMDCore OS Release Readiness Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Leave JMDCore OS locally ready to validate and deploy to `jmdcore.com`, with future credential additions reduced to a badge asset and one catalog record.

**Architecture:** Harden the existing Vite/React SPA rather than changing frameworks. Keep one typed static content source, place public metadata assets under `public/`, and use GitHub Actions to validate and publish the generated `dist/` artifact.

**Tech Stack:** React 19, TypeScript, Vite 8, Vitest, Playwright, axe-core, GitHub Pages/Actions

**Spec:** `docs/superpowers/specs/2026-11-28-release-readiness-design.md`

## Global Constraints

- Do not deploy, push, merge, alter DNS, or change GitHub repository settings.
- Keep Spanish-only content and the production URL `https://jmdcore.com/`.
- Preserve the current seven-app product scope and initial desktop composition.
- Do not invent professional or educational evidence.
- All launch checks must be reproducible locally.

## Review Focus

- A direct hash route must load under GitHub Pages without a rewrite.
- Multiple Spotlight launchers must return focus to the actual invoking control.
- A one-credential Academy and a multi-credential Academy must both remain usable.
- Social crawlers without JavaScript must receive complete absolute metadata from `index.html`.
- Reduced-motion and keyboard-only visitors must retain access to all launch-critical navigation.

---

### Task 1: Correct launch-blocking semantics and project layout

**Files:**
- Modify: `src/apps/profile/ProfileApp.tsx`
- Modify: `src/app.css`
- Modify: `tests/e2e/accessibility.spec.ts`
- Modify: `tests/e2e/desktop.spec.ts`

**Interfaces:**
- Consumes: existing Profile and Projects markup/classes.
- Produces: one page-level `main` landmark and a stationary `.projects-app__sidebar` during detail scrolling.

- [x] Add focused browser assertions for landmark uniqueness and fixed project-rail geometry.
- [x] Run those tests and confirm the current implementation fails.
- [x] Replace the nested profile landmark and correct the project grid/scroll containment.
- [x] Run the focused tests and commit the passing result.

### Task 2: Align browser coverage with the current application set

**Files:**
- Modify: `tests/e2e/accessibility.spec.ts`
- Modify: `tests/e2e/desktop.spec.ts`
- Modify: `tests/e2e/mobile.spec.ts`

**Interfaces:**
- Consumes: `APP_REGISTRY`, current Dock order, Finder, Spotlight, Mission Control.
- Produces: E2E coverage for seven current apps with no Timeline/CV or docked Settings assumptions.

- [ ] Update failing expectations to current controls and exact app counts.
- [ ] Remove retired-app scenarios and replace them with Finder/current-app coverage where equivalent behavior still matters.
- [ ] Run the complete E2E suite and classify any remaining failures as implementation defects.
- [ ] Fix only current-scope defects, rerun E2E, and commit.

### Task 3: Make credentials a maintainable verified catalog

**Files:**
- Create: `src/content/credentials.ts`
- Create: `src/content/credentials.test.ts`
- Create: `docs/ADDING-CREDENTIALS.md`
- Modify: `src/content/portfolio.ts`

**Interfaces:**
- Produces: `academyCredentials: Credential[]` imported by `portfolioContent.credentials`.

- [ ] Add validation tests for unique IDs, HTTPS verification URLs, human-readable dates, descriptions, image alt text, and asset URLs.
- [ ] Run the test and confirm the catalog does not yet exist.
- [ ] Extract the real Google credential into `academyCredentials` without changing rendered content.
- [ ] Document the two-step badge addition workflow and run the focused tests.
- [ ] Commit the catalog and guide.

### Task 4: Add production social and search identity

**Files:**
- Create: `public/favicon.svg`
- Create: `public/apple-touch-icon.svg`
- Create: `public/site.webmanifest`
- Create: `public/robots.txt`
- Create: `public/sitemap.xml`
- Create: `public/jmdcore-social-card.svg`
- Create: `public/jmdcore-social-card.png`
- Create: `scripts/generate-social-card.mjs`
- Create: `src/seo/metadata.test.ts`
- Modify: `index.html`

**Interfaces:**
- Produces: absolute `https://jmdcore.com/` canonical/social URLs and deterministic 1200 × 630 social artwork.

- [ ] Add metadata tests that parse `index.html` and assert every required public asset exists.
- [ ] Run the tests and confirm the assets/metadata are missing.
- [ ] Add metadata, JSON-LD, public files, and editable social-card source.
- [ ] Generate the PNG through Playwright at exactly 1200 × 630.
- [ ] Run focused tests and build; inspect the production artifact and commit.

### Task 5: Prepare guarded GitHub Pages publication

**Files:**
- Create: `.github/workflows/pages.yml`
- Create: `docs/LAUNCH-CHECKLIST.md`
- Modify: `package.json`

**Interfaces:**
- Produces: `npm run verify:release` and a Pages workflow that deploys `dist/` only after validation.

- [ ] Add a release verification script covering unit tests, build, and E2E.
- [ ] Add the workflow with Pages permissions, concurrency, build/test artifact upload, and deploy job restricted to `main`/manual dispatch.
- [ ] Document the manual Pages source, custom-domain, HTTPS, LinkedIn Post Inspector, and rollback checks.
- [ ] Validate workflow syntax/configuration locally where possible and commit.

### Task 6: Complete the release candidate verification

**Files:**
- Modify only files implicated by a failing release check.

**Interfaces:**
- Consumes: all prior task outputs.
- Produces: a locally verified release candidate with no deployment.

- [ ] Run `npm test` and require all unit tests to pass.
- [ ] Run `npm run build` and inspect `dist/` for all public launch assets.
- [ ] Run `npm run test:e2e` and require all current-scope browser tests to pass.
- [ ] Run `git diff --check`, inspect working-tree status, and perform a final browser smoke test.
- [ ] Commit any verification-only fixes and preserve the local feature branch/worktree.
