# Genie window transition — design

## Intent

Make minimizing and closing a window feel physically connected to its application icon in the Dock. The result should evoke the clarity and delight of macOS without copying its exact rendering or adding a heavy graphics dependency.

## Goals

- Minimize a window toward the live centre of its own Dock icon in roughly 460 ms.
- Close with a shorter, slightly sharper version of the same absorption gesture.
- Restore a minimized window from its Dock icon using the reverse visual language.
- Keep all existing window-manager behavior, routes, focus handling and persistence intact.
- Skip decorative motion immediately when the operating system or JMDCore setting requests reduced motion.

## Non-goals and anti-goals

- No pixel-for-pixel clone of Apple's proprietary Genie implementation.
- No canvas, WebGL, screenshotting of window contents or new animation dependency.
- No delayed state change when the browser cannot animate or reduced motion is enabled.
- No animation that leaves invisible windows intercepting input.

## Approaches considered

1. **CSS/Web Animations Genie (selected).** Animate the real window through tapered `clip-path` shapes, translation, scale, slight skew, blur and opacity. It is lightweight, targets the real Dock position and degrades safely.
2. **Simple translate-and-scale.** Very robust but reads as an ordinary zoom rather than an absorption effect.
3. **Canvas/WebGL distortion.** Could approximate the original mesh deformation more closely, but adds substantial complexity, rendering cost and accessibility risk for a short decorative transition.

## Interaction design

- **Minimize:** the titlebar begins moving first, the lower edge narrows, then the full surface funnels into the icon. The window remains present during the animation and becomes minimized only after it finishes.
- **Close:** the same trajectory runs faster, with a little more blur and opacity loss; the window is removed only after completion.
- **Restore from Dock:** the window becomes visible, starts compressed at the icon position and unfolds into its stored geometry.
- The target is measured at interaction time so Dock magnification, viewport size and moved windows do not produce stale coordinates.
- A window in transition receives a state attribute, ignores pointer input and cannot start a second transition.

## Technical design

- Add a stable `data-dock-app` target to each Dock application button.
- Add a small transition module that:
  - derives the translation vector from window and icon rectangles;
  - builds minimize, close and restore keyframes;
  - runs them through the browser Web Animations API;
  - resolves immediately when animation support is missing or motion is reduced.
- Route window-control buttons and the Ventana menu through the same transition-aware commands in `DesktopShell`; dispatch the existing reducer action only after an exit animation resolves.
- Restoring from the Dock dispatches the existing restore action first, then animates the newly visible frame on the next paint.
- Keep Mission Control and guided-tour restoration deterministic; they may restore directly without the Dock-origin animation.
- Add CSS only for transition state, rendering hints and pointer protection. The geometry remains owned by `react-rnd` and the existing window manager.

## Verification

- Unit-test hand-derived target vectors and the shape/direction of minimize, close and restore keyframes.
- Component-test that minimize and close defer their reducer result until the animation finishes, while reduced motion acts immediately.
- Browser-test that the transition state appears, finishes at the correct Dock application, restores successfully and leaves no detectable accessibility violations.
- Run the complete unit suite, production build and Playwright suite before completion.
