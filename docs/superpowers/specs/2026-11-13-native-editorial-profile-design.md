# Native Editorial Profile Design

## Intent

Replace the current card-heavy Profile presentation with the approved **Editorial nativa** direction: a restrained, professional profile that reads like a real macOS application rather than a generated dashboard.

## Goals

- Present the approved Spanish profile copy with AI and automation as the central professional focus.
- Use a native macOS information layout: quiet sidebar, editorial content column, hairline dividers, system typography and a restrained blue accent.
- Preserve working GitHub, LinkedIn and email links.
- Keep the Profile usable inside both desktop windows and the existing mobile application shell.

## Non-goals

- No changes to the desktop shell, window manager, Dock, menus or other portfolio applications.
- No deployment or production replacement.
- No new dependencies, photos, invented metrics or unverified professional claims.
- Capabilities and education remain available in their dedicated applications; Profile summarizes them instead of duplicating card grids.

## Approved content

**Identity:** José Miguel Díaz

**Role:** Ingeniería Informática · IA aplicada · Automatización

**Headline:** IA aplicada, automatización y software para convertir problemas en sistemas útiles.

**Summary:** Perfil orientado al desarrollo de productos y herramientas que combinan software, inteligencia artificial y automatización. El objetivo: reducir trabajo manual, conectar sistemas y transformar procesos complejos en soluciones claras, funcionales y comprobables.

**Current status:** Fase final del Grado en Ingeniería Informática. Disponible para oportunidades junior, prácticas y colaboraciones relacionadas con desarrollo de software, IA aplicada y automatización.

**Focus areas:**

- IA aplicada al desarrollo de software.
- Automatización de procesos y tareas repetitivas.
- Desarrollo de productos digitales completos.
- Infraestructura, despliegue y herramientas self-hosted.
- Calidad, pruebas y mejora continua.

## Visual direction

- A compact left sidebar identifies José Miguel and exposes the Profile sections as static navigation context.
- The main area leads with the professional role, headline and summary, followed by focus and current-status columns.
- Use flat translucent/neutral surfaces, hairline separators and modest corner radii.
- Remove the rotated gradient monogram, evidence pills, capability cards and decorative radial glow from Profile.
- Links use quiet native controls with Lucide icons; they remain clear and keyboard accessible.
- On narrow/mobile layouts, the sidebar becomes a compact top identity/navigation strip and the content columns stack without horizontal overflow.

## Approaches considered

- **Editorial nativa — selected:** closest to a genuine macOS application and the best balance of personality, clarity and restraint.
- **Documento profesional:** cleaner as a printable CV, but less integrated with the operating-system metaphor.
- **Información del sistema:** highly technical and credible, but too utilitarian for the primary personal introduction.

## Acceptance criteria

- Profile renders the approved headline, summary, status and all five focus areas from `portfolioContent`.
- GitHub, LinkedIn and email links keep their verified destinations.
- The old evidence metrics and capability-card grid are no longer rendered in Profile.
- The layout reflows for the existing mobile shell and does not depend on hover.
- Existing Profile-focused component tests and type checking pass.

