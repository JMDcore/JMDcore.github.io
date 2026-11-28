# Finder and Spotlight Dock Design

## Intent

Make the dock feel closer to macOS and reserve its permanent space for the most useful navigation surfaces.

## Chosen approach

- Restore Finder as a real portfolio application and place it first in the desktop dock.
- Keep Perfil, Proyectos, Academy, Terminal and Contacto as the remaining dock applications.
- Add Spotlight as a dock utility beside Mission Control; it opens the existing search overlay.
- Keep Ajustes available through Spotlight and the application registry, but omit it from the desktop dock.
- Preserve the existing initial window composition and mobile behavior.

## Alternatives considered

- Removing Ajustes completely would simplify the registry, but would also discard accessibility and desktop reset controls.
- Keeping Spotlight only in the top bar would avoid another icon, but would not produce the clearer macOS-style dock requested.

## Constraints

- Local-only change; do not deploy.
- Finder must expose only valid retained destinations.
- Dock motion, keyboard focus and reduced-motion behavior must continue to include utility buttons.
