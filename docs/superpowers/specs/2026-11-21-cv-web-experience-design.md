# CV Web Experience Design

## Intent

Replace the document-like CV preview with a native JMDCore OS application. The view should communicate professional identity, technical focus, selected work, education, credential, and contact as a polished web experience rather than as a printable A4 page.

## Direction

- Use a full-window editorial interface with an asymmetrical hero, portrait module, contact controls, project showcase, and compact professional records.
- Preserve the approved Spanish content, project order, photo, Tenerife location, education status, and verified credential.
- Give each project an identifiable accent without turning the view into a generic card grid.
- Use subtle entrance and hover motion, glass depth, and restrained technical details that remain legible to non-technical visitors.
- Reflow into a natural mobile page rather than shrinking a desktop document.

## Non-goals

- No PDF generation, download toolbar, print-sheet styling, employment history, language section, academic duration, or invented metrics.
- No deployment or changes outside the local worktree.

## Approaches considered

1. **Web-native professional profile (selected):** a coherent application that uses the whole window and reveals the information through composition and interaction. This best matches the operating-system concept and the user's correction.
2. **Interactive document:** keep the A4 metaphor and add web interactions. Rejected because the document metaphor is the problem.
3. **Dashboard of technical metrics:** visually dynamic but would require artificial counters and feel more "vibecoded" than professional.

## Responsive and accessibility behavior

- Desktop: broad editorial canvas with an asymmetrical hero and a two-column content progression.
- Narrow windows and mobile: one readable column, full-width controls, no horizontal overflow.
- Semantic headings, labelled navigation, visible focus states, real links, and reduced-motion support.

