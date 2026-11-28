# JMDCore OS Release Readiness Design

## Intent

Prepare the local JMDCore OS portfolio for a production launch at `https://jmdcore.com/` and for sharing on LinkedIn, without deploying or changing the live site during this task. Afterward, routine content maintenance should primarily consist of adding verified course credentials and their badge images.

## Goals

- Keep the current macOS-inspired desktop, adaptive mobile shell, real project content, and initial window composition.
- Remove launch blockers: real accessibility/layout regressions and obsolete end-to-end expectations.
- Add complete browser, search, and social-sharing identity, including a deterministic 1200 × 630 Open Graph image.
- Prepare a GitHub Pages workflow that validates before deployment and only deploys from the default branch or an explicit workflow dispatch.
- Centralize credential records and document the small, repeatable process for adding a future badge.
- Finish with passing unit, build, and browser suites.

## Non-goals

- Do not deploy, push, merge, or change GitHub repository settings or DNS.
- Do not add another portfolio application or redesign Finder.
- Do not add analytics, cookies, a CMS, a backend, or a contact-form service.
- Do not invent courses, credentials, work experience, dates, or evidence.

## Constraints

- Spanish remains the only locale.
- Production URL is `https://jmdcore.com/`.
- Hosting remains GitHub Pages from `JMDcore/JMDcore.github.io`.
- Hash-based application routes remain shareable without server rewrites.
- Social artwork must be generated deterministically from repository assets, not contain AI-generated text, and remain editable.
- The existing `CNAME` is preserved; the GitHub Pages custom-domain setting remains a manual launch prerequisite.
- Respect reduced motion, keyboard navigation, and accessible landmark structure.

## Approaches

### Selected: release hardening in the existing Vite application

Keep the current stack, repair the implementation and tests in place, add static metadata/assets, and create a standard Pages workflow. This has the lowest operational cost and preserves the portfolio exactly as designed.

### Considered: migrate to an SEO framework

Moving to a server-rendered framework could create per-route metadata, but the portfolio uses hash routes and one public landing document. The migration would add risk without improving the launch enough to justify it.

### Considered: introduce a CMS for credentials

A CMS would make editing remote, but one central typed credential catalog plus a short guide is simpler, versioned, and appropriate for the expected update frequency.

## Design

### Product correctness

Replace nested `main` landmarks inside desktop windows with neutral semantic containers while retaining one top-level page landmark. Ensure the project navigation rail does not move when project detail content scrolls. Update browser tests to the current seven-app registry and current Dock utilities; remove coverage for retired Timeline and CV applications rather than restoring them.

### Credential maintenance

Move credentials into a focused `src/content/credentials.ts` catalog consumed by `portfolioContent`. Add validation tests for unique IDs, required public verification URLs, descriptions, dates, image alt text, and imported badge images. Document the exact image and record fields needed for another credential.

### Social and search identity

Add canonical, Open Graph, Twitter card, robots, and structured Person/WebSite data to `index.html`. Add favicon, Apple touch icon, web manifest, `robots.txt`, and `sitemap.xml`. Create editable social-card source plus a committed 1200 × 630 PNG at a stable public URL.

### Deployment preparation

Add a GitHub Pages workflow that installs the locked dependencies, runs unit tests, builds, installs Chromium, runs end-to-end tests against the built application, uploads `dist`, and deploys only after validation. Preserve the custom-domain documentation and add a concise launch checklist for the few repository-setting actions that cannot be prepared locally.

## Acceptance criteria

- `npm test`, `npm run build`, and `npm run test:e2e` pass.
- The build output contains the social image, icons, manifest, robots file, and sitemap.
- The HTML contains canonical, Open Graph, Twitter, and JSON-LD metadata for `jmdcore.com`.
- No test or visitor-facing navigation references retired applications.
- Desktop project navigation remains stationary while detail content scrolls.
- A future credential can be added by placing one image and one typed catalog entry, following the guide.
- No network deployment or remote repository mutation occurs.
