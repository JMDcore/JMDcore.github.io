# Portfolio app pruning design

## Intent

Reduce visual noise and duplicated content so the local portfolio feels deliberate, remains lightweight, and gives priority to the strongest verified sections.

## Scope

- Keep `Perfil`, `Proyectos`, `Academy`, `Terminal`, `Contacto`, and `Ajustes` as the complete public application set.
- Remove `Monitor del sistema`, `Finder`, `Timeline`, and `CV` from desktop, mobile, routing, icons, and application code.
- Preserve the underlying portfolio content used elsewhere, including location, education, and timeline data.
- Keep the initial desktop composition unchanged: `Perfil`, `Proyectos`, and `Academy`.
- Keep the work local and do not deploy.

## Approach

Remove the retired apps from the central registry so every registry-driven surface loses them consistently, then delete their dedicated renderers and styles. Update Terminal's `ls` output to describe only the curated public app set. Git history remains the recovery mechanism if any retired view is revisited.

## Deferred

The lightweight animated capability map is a separate follow-up and is not part of this pruning change.
