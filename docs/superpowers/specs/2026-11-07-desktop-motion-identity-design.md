# JMDCore OS Desktop Motion Identity Design

## Intent

Make the desktop feel like a designed operating system rather than a portfolio placed inside draggable cards. The experience must read as polished to non-technical visitors while reinforcing technical mastery through coherent motion, depth and custom iconography.

## Goals

- Give the Dock continuous, cursor-distance magnification with smooth neighbouring response.
- Keep the existing bespoke SVG icon language and improve its material depth instead of replacing it with stock icons.
- Launch previously closed applications from their Dock icon with a short icon response and a spatial window transition.
- Animate maximize and restore as one continuous geometry change rather than an instantaneous resize.
- Make active and inactive windows visibly different without reducing readability.
- Turn Mission Control into a dimensional overview using the real application icons and window state.
- Preserve keyboard access, reduced-motion behaviour and the existing adaptive mobile shell.

## Non-goals

- Reproducing Apple's proprietary artwork or motion pixel-for-pixel.
- Changing portfolio content, application structure or mobile navigation.
- Adding a new animation or icon dependency.
- Publishing, merging or deploying the prototype.

## Constraints

- Work remains on the local `feat/jmdcore-os-local` branch.
- Use React, CSS custom properties and the Web Animations API already used by the shell.
- All spatial motion must degrade to an immediate state change when JMDCore or the operating system requests reduced motion.
- Dock buttons remain normal accessible buttons with keyboard focus and existing labels.
- Existing minimize, close and restore Genie behaviour remains intact.

## Approaches considered

### Keep selector-based hover magnification

The existing CSS raises the hovered icon and two neighbours. It is cheap and robust but visibly jumps between fixed states and cannot produce the fluid Dock wave requested.

### Add a general motion framework to every desktop surface

This could centralize springs, but the project already has the required platform primitives and an installed motion dependency is not needed for these narrowly scoped transitions. It would add abstraction without improving the spatial contracts.

### Use a small geometry layer plus CSS presentation — selected

Pure functions calculate Dock influence and FLIP geometry. React applies live CSS variables, while the Web Animations API owns finite launch and window transitions. This keeps behaviour testable, avoids a dependency change and lets reduced motion bypass the entire decorative layer.

## Experience design

### Dock

The cursor produces a 150 px influence field. The nearest icon reaches 1.42 scale and 18 px lift; influence falls through a smoothstep curve so adjacent icons move as a continuous wave. Keyboard focus produces the same composition. Leaving the Dock settles every icon back to rest.

Opening a closed application gives its icon a restrained two-beat launch response while the new window unfolds from that icon. Existing windows continue to focus or restore without creating duplicates.

### Windows

The active window stays crisp, luminous and visually forward. Inactive windows lose a small amount of saturation and depth but remain fully legible. Maximize and restore use FLIP geometry from the previous rectangle into the new one, with no reducer or persistence changes.

### Mission Control

The overview uses perspective, staggered arrival and the real bespoke application icons. Each preview exposes whether its window is active or minimized. Hover and keyboard focus bring one preview forward without hiding the others.

## Accessibility and failure behaviour

- Reduced motion skips magnification interpolation, icon bounce and spatial window animation.
- Missing Web Animations support falls back to the reducer state change immediately.
- Pointer-driven magnification is decorative; all controls keep their existing focus and click behaviour.
- Transient animations never delay opening or maximizing if they fail.

## Validation

- Pure unit tests pin Dock influence and FLIP geometry.
- Component tests prove Dock focus/reset, closed-app launch and maximize lifecycle behaviour.
- Chromium tests verify continuous neighbour scaling, Dock-aligned opening, maximize transition state and Mission Control depth without accessibility regressions.
