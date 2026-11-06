# JMDCore OS Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir localmente un portfolio estático en español que se comporte como un sistema operativo Crystal Day, con escritorio vivo, ventanas funcionales, aplicaciones de contenido y una experiencia móvil adaptativa.

**Architecture:** Una SPA React/TypeScript separa el shell del sistema, el dominio puro del gestor de ventanas, el registro de aplicaciones y el contenido tipado. Zustand adapta el reducer del gestor a React; el routing por hash permite enlaces directos en hosting estático; escritorio y móvil comparten contenido y rutas, pero usan shells distintos.

**Tech Stack:** Node `^22.12.0 || ^24.0.0 || >=26`, npm, React 19.3.1, TypeScript 7.0.2, Vite 8.3.6, Zustand 5.1.0, Motion 14.10.1, React Router 7.18.5, react-rnd 10.5.3, Lucide React 1.70.0, Vitest 5.1.0, Testing Library, happy-dom 21.0.4, Playwright 1.65.0, axe-core Playwright 4.14.0.

**Spec:** `docs/superpowers/specs/2026-11-06-jmdcore-os-design.md`

## Global Constraints

- Primera versión exclusivamente en español; sin infraestructura i18n.
- Ejecución y validación locales; no desplegar ni modificar jmdcore.com.
- Salida estática compatible con GitHub Pages o alojamiento equivalente.
- No añadir backend, autenticación, CMS, métricas de servidor inventadas ni código ejecutable desde Terminal.
- Fuente de contenido: jmdcore.com, después repositorios públicos y perfil público de GitHub; los conflictos quedan pendientes, no se adivinan.
- Crystal Day debe usar recursos propios y no copiar marcas ni recursos propietarios de Apple.
- Objetivo WCAG 2.2 AA; soporte para las dos versiones estables más recientes de Chrome, Edge, Firefox y Safari, además de Safari iOS y Chrome Android.
- Animaciones normales de 160–320 ms; arranque de 600–900 ms; `prefers-reduced-motion` elimina movimiento no esencial.
- Una recarga restaura la composición de escritorio vivo; solo persisten preferencias y geometría válida.
- Los botones de CV o recursos opcionales solo se habilitan cuando el recurso real existe.

## Review Focus

- Estado de `localStorage` corrupto, antiguo o con ventanas fuera de pantalla: Task 2 debe descartarlo o migrarlo y devolver geometría visible.
- URLs directas y navegación Atrás/Adelante: Task 4 debe abrir la aplicación o proyecto correcto sin duplicar historial ni recargar.
- Cambio entre viewport de escritorio y móvil: Task 7 debe conservar la ruta activa y presentar una navegación utilizable sin geometría inválida.
- Movimiento reducido y ausencia de `backdrop-filter`: Tasks 3 y 8 deben omitir el arranque y usar superficies opacas legibles.
- Acciones rápidas o solapadas sobre ventanas —enfocar, mover, minimizar y cerrar—: Task 2 debe mantener IDs únicos, foco y `zIndex` coherentes.

---

## Estructura de archivos

```text
index.html
package.json
package-lock.json
tsconfig.json
vite.config.ts
playwright.config.ts
src/
  main.tsx
  App.tsx
  app.css
  test/setup.ts
  content/
    types.ts
    portfolio.ts
    portfolio.test.ts
  design-system/
    tokens.css
    glass.css
    controls.css
  apps/
    registry.ts
    profile/ProfileApp.tsx
    projects/ProjectsApp.tsx
    academy/AcademyApp.tsx
    contact/ContactApp.tsx
    terminal/commands.ts
    terminal/TerminalApp.tsx
    finder/FinderApp.tsx
    timeline/TimelineApp.tsx
    monitor/SystemMonitorApp.tsx
    cv/CvApp.tsx
    settings/SettingsApp.tsx
  window-manager/
    types.ts
    defaults.ts
    geometry.ts
    reducer.ts
    persistence.ts
    store.ts
    window-manager.test.ts
  routing/
    portfolio-route.ts
    PortfolioRouter.tsx
    portfolio-route.test.ts
  shell/
    PortfolioShell.tsx
    desktop/DesktopShell.tsx
    desktop/TopBar.tsx
    desktop/Dock.tsx
    desktop/WindowLayer.tsx
    desktop/WindowFrame.tsx
    desktop/BootScreen.tsx
    desktop/desktop-shell.test.tsx
    mobile/MobileShell.tsx
    mobile/MobileHome.tsx
    mobile/MobileAppView.tsx
    mobile/mobile-shell.test.tsx
    spotlight/search.ts
    spotlight/Spotlight.tsx
    mission-control/MissionControl.tsx
    navigation.test.tsx
  hooks/
    useMediaQuery.ts
    useReducedMotionPreference.ts
  lib/
    storage.ts
    optional-resource.ts
tests/
  e2e/desktop.spec.ts
  e2e/mobile.spec.ts
  e2e/accessibility.spec.ts
public/
  icons/
```

## Task 1: Base del proyecto, sistema visual y contenido tipado

**Files:**
- Modify: `index.html`
- Create: `package.json`
- Create: `package-lock.json`
- Create: `tsconfig.json`
- Create: `vite.config.ts`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/app.css`
- Create: `src/test/setup.ts`
- Create: `src/design-system/tokens.css`
- Create: `src/design-system/glass.css`
- Create: `src/design-system/controls.css`
- Create: `src/content/types.ts`
- Create: `src/content/portfolio.ts`
- Create: `src/content/portfolio.test.ts`
- Create: `src/apps/registry.ts`

**Interfaces:**
- Consumes: información pública verificada descrita en la spec.
- Produces: `PortfolioContent`, `portfolioContent`, `AppId`, `AppDefinition`, `APP_REGISTRY` y tokens CSS usados por todas las tareas posteriores.

- [ ] **Step 1: Crear el manifiesto y la configuración mínima**

Definir scripts `dev`, `build`, `preview`, `test`, `test:watch`, `test:e2e` y `typecheck`. Fijar las versiones del encabezado y configurar Vitest con `happy-dom` y `src/test/setup.ts`.

- [ ] **Step 2: Instalar dependencias y generar el lockfile**

Run: `npm install`

Expected: `package-lock.json` creado sin errores de engine ni vulnerabilidades críticas reportadas por la instalación.

- [ ] **Step 3: Escribir las pruebas fallidas del contenido**

En `src/content/portfolio.test.ts`, probar que:

```ts
expect(portfolioContent.locale).toBe('es');
expect(portfolioContent.projects.map(({ id }) => id)).toEqual([
  'clientflow', 'changelens', 'hookshield'
]);
expect(new Set(portfolioContent.projects.map(({ id }) => id)).size).toBe(3);
expect(portfolioContent.cv.available).toBe(false);
expect(portfolioContent.cv.downloadUrl).toBeUndefined();
expect(portfolioContent.contact.email).toMatch(/@/);
```

Añadir una aserción que rechace proyectos, credenciales o timeline con campos obligatorios vacíos.

- [ ] **Step 4: Ejecutar la prueba para verificar que falla**

Run: `npm test -- src/content/portfolio.test.ts`

Expected: FAIL porque `portfolioContent` y sus tipos todavía no existen.

- [ ] **Step 5: Implementar tipos, contenido, registro y base visual**

Crear `PortfolioContent`, `Project`, `Credential`, `TimelineEntry`, `ContactLinks` y `OptionalCv`. `portfolioContent` contendrá solo datos verificables y marcará el PDF como ausente. Definir:

```ts
export type AppId =
  | 'profile' | 'projects' | 'academy' | 'terminal' | 'monitor'
  | 'finder' | 'timeline' | 'cv' | 'contact' | 'settings';

export interface AppDefinition {
  id: AppId;
  label: string;
  icon: string;
  defaultSize: { width: number; height: number };
  minSize: { width: number; height: number };
  mobilePriority: number;
}

export const APP_REGISTRY: Record<AppId, AppDefinition>;
```

Crear el root React y tokens para color, espacio, radio, blur, sombra, duración y foco. `App.tsx` mostrará temporalmente un shell semántico mínimo con el nombre JMDCore OS.

- [ ] **Step 6: Verificar pruebas, tipos y build**

Run: `npm test -- src/content/portfolio.test.ts && npm run typecheck && npm run build`

Expected: todas las pruebas PASS; TypeScript y Vite terminan con código 0.

- [ ] **Step 7: Commit**

```bash
git add index.html package.json package-lock.json tsconfig.json vite.config.ts src
git commit -m "feat: establish jmdcore os foundation"
```

## Task 2: Dominio y persistencia del gestor de ventanas

**Files:**
- Create: `src/window-manager/types.ts`
- Create: `src/window-manager/defaults.ts`
- Create: `src/window-manager/geometry.ts`
- Create: `src/window-manager/reducer.ts`
- Create: `src/window-manager/persistence.ts`
- Create: `src/window-manager/store.ts`
- Create: `src/window-manager/window-manager.test.ts`
- Create: `src/lib/storage.ts`

**Interfaces:**
- Consumes: `AppId` y `APP_REGISTRY` de Task 1.
- Produces: `WindowInstance`, `DesktopState`, `WindowAction`, `createInitialDesktopState`, `reduceWindowState`, `clampGeometry`, `loadPersistedGeometry`, `savePersistedGeometry`, `useWindowStore`.

- [ ] **Step 1: Escribir pruebas fallidas del reducer y geometría**

Probar en `window-manager.test.ts`:

```ts
const initial = createInitialDesktopState({ width: 1440, height: 900 });
expect(initial.windows.map(({ appId }) => appId)).toEqual([
  'profile', 'monitor', 'projects'
]);

const opened = reduceWindowState(initial, { type: 'open', appId: 'academy' });
expect(opened.windows.filter(({ appId }) => appId === 'academy')).toHaveLength(1);
expect(opened.focusedWindowId).toBe(opened.windows.at(-1)?.id);
```

Añadir casos para minimizar/restaurar, maximizar/restaurar, cerrar, acciones rápidas solapadas, IDs únicos y `zIndex` sin empates.

- [ ] **Step 2: Escribir pruebas fallidas de persistencia defensiva**

Probar geometría parcialmente fuera del viewport, JSON corrupto, versión antigua y valores `NaN`/negativos. El resultado debe ser geometría visible o los defaults; nunca una excepción.

- [ ] **Step 3: Ejecutar las pruebas para verificar que fallan**

Run: `npm test -- src/window-manager/window-manager.test.ts`

Expected: FAIL porque el dominio del gestor todavía no existe.

- [ ] **Step 4: Implementar el dominio puro**

Definir:

```ts
export interface Viewport { width: number; height: number }
export interface WindowGeometry { x: number; y: number; width: number; height: number }
export interface WindowInstance {
  id: string;
  appId: AppId;
  geometry: WindowGeometry;
  restoreGeometry?: WindowGeometry;
  minimized: boolean;
  maximized: boolean;
  zIndex: number;
}
export interface DesktopState {
  windows: WindowInstance[];
  focusedWindowId: string | null;
  nextZIndex: number;
}
export function createInitialDesktopState(viewport: Viewport): DesktopState;
export function reduceWindowState(state: DesktopState, action: WindowAction): DesktopState;
export function clampGeometry(
  geometry: WindowGeometry,
  viewport: Viewport,
  minimum: { width: number; height: number }
): WindowGeometry;
```

Una aplicación tendrá como máximo una ventana. La composición inicial usa Perfil, Monitor y Proyectos.

- [ ] **Step 5: Implementar persistencia y adaptador Zustand**

Persistir solo geometría bajo una clave versionada. `useWindowStore` expondrá `dispatch(action)` y `resetDesktop(viewport)`. El estado completo de sesión no se escribe en almacenamiento.

- [ ] **Step 6: Verificar pruebas y tipos**

Run: `npm test -- src/window-manager/window-manager.test.ts && npm run typecheck`

Expected: PASS y TypeScript con código 0.

- [ ] **Step 7: Commit**

```bash
git add src/window-manager src/lib/storage.ts
git commit -m "feat: add resilient window manager"
```

## Task 3: Shell Crystal Day y checkpoint visual

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/app.css`
- Create: `src/shell/PortfolioShell.tsx`
- Create: `src/shell/desktop/DesktopShell.tsx`
- Create: `src/shell/desktop/TopBar.tsx`
- Create: `src/shell/desktop/Dock.tsx`
- Create: `src/shell/desktop/WindowLayer.tsx`
- Create: `src/shell/desktop/WindowFrame.tsx`
- Create: `src/shell/desktop/BootScreen.tsx`
- Create: `src/shell/desktop/desktop-shell.test.tsx`
- Create: `src/hooks/useMediaQuery.ts`
- Create: `src/hooks/useReducedMotionPreference.ts`

**Interfaces:**
- Consumes: `useWindowStore`, `APP_REGISTRY` y tokens de Tasks 1–2.
- Produces: `PortfolioShell`, `DesktopShell`, `WindowFrame` y shell visual que alojará las aplicaciones.

- [ ] **Step 1: Escribir pruebas fallidas del shell**

Probar que el escritorio renderiza barra superior, dock y las tres ventanas iniciales; que cada control tiene nombre accesible; que minimizar Perfil lo retira del layer pero lo mantiene marcado como abierto en el dock; y que movimiento reducido impide renderizar `BootScreen`.

- [ ] **Step 2: Añadir la prueba de fallback visual**

Renderizar con una clase raíz `no-backdrop-filter` y afirmar que las superficies usan la clase `glass-surface--opaque` en vez de depender únicamente del blur.

- [ ] **Step 3: Ejecutar para verificar que falla**

Run: `npm test -- src/shell/desktop/desktop-shell.test.tsx`

Expected: FAIL porque los componentes no existen.

- [ ] **Step 4: Implementar el shell de escritorio**

Usar `react-rnd` para movimiento/redimensionado y despachar geometría solo al terminar cada gesto. Crear controles de cerrar, minimizar y maximizar como botones accesibles. La barra superior refleja la aplicación enfocada; el dock indica abierta y activa.

- [ ] **Step 5: Implementar Crystal Day y arranque**

Reproducir el mockup aprobado con fondo luminoso, cristales, sombras, iconos de aplicaciones y composición viva. `BootScreen` dura entre 600 y 900 ms solo en la primera vista de la sesión y desaparece con movimiento reducido.

- [ ] **Step 6: Verificar tests y abrir el checkpoint visual local**

Run: `npm test -- src/shell/desktop/desktop-shell.test.tsx && npm run typecheck && npm run dev -- --host 127.0.0.1`

Expected: tests PASS; el navegador muestra Perfil en primer plano, Monitor y Proyectos como ventanas secundarias, dock y barra superior con fidelidad al mockup Crystal Day.

- [ ] **Step 7: Commit**

```bash
git add src/App.tsx src/app.css src/shell src/hooks
git commit -m "feat: build crystal day desktop shell"
```

## Task 4: Perfil, Proyectos, Academy, Contacto y routing

**Files:**
- Create: `src/routing/portfolio-route.ts`
- Create: `src/routing/PortfolioRouter.tsx`
- Create: `src/routing/portfolio-route.test.ts`
- Create: `src/apps/profile/ProfileApp.tsx`
- Create: `src/apps/projects/ProjectsApp.tsx`
- Create: `src/apps/academy/AcademyApp.tsx`
- Create: `src/apps/contact/ContactApp.tsx`
- Create: `src/apps/primary-apps.test.tsx`
- Modify: `src/shell/PortfolioShell.tsx`
- Modify: `src/shell/desktop/WindowLayer.tsx`

**Interfaces:**
- Consumes: `portfolioContent`, `AppId`, `useWindowStore`, `WindowFrame`.
- Produces: `PortfolioRoute`, `parsePortfolioHash`, `formatPortfolioHash`, `navigateToRoute`, y las cuatro aplicaciones primarias.

- [ ] **Step 1: Escribir pruebas fallidas de rutas**

Probar:

```ts
expect(parsePortfolioHash('#/app/profile')).toEqual({ kind: 'app', appId: 'profile' });
expect(parsePortfolioHash('#/projects/clientflow')).toEqual({
  kind: 'project', projectId: 'clientflow'
});
expect(parsePortfolioHash('#/projects/unknown')).toEqual({ kind: 'home' });
```

Añadir una prueba con `hashchange` que simule Atrás/Adelante y confirme que no se vuelve a insertar la misma ruta.

- [ ] **Step 2: Escribir pruebas fallidas de aplicaciones primarias**

Probar que Perfil muestra nombre, foco, formación y enlaces; Proyectos abre ClientFlow por ruta; Academy muestra credenciales verificadas sin inventar cursos; Contacto usa `mailto:` y enlaces HTTPS.

- [ ] **Step 3: Ejecutar para verificar que falla**

Run: `npm test -- src/routing/portfolio-route.test.ts src/apps/primary-apps.test.tsx`

Expected: FAIL porque el router y las aplicaciones no existen.

- [ ] **Step 4: Implementar routing por hash**

Definir:

```ts
export type PortfolioRoute =
  | { kind: 'home' }
  | { kind: 'app'; appId: AppId }
  | { kind: 'project'; projectId: string };
export function parsePortfolioHash(hash: string): PortfolioRoute;
export function formatPortfolioHash(route: PortfolioRoute): string;
export function navigateToRoute(route: PortfolioRoute, mode?: 'push' | 'replace'): void;
```

La ruta abre/enfoca la aplicación correspondiente. Posición, tamaño y foco no generan historial.

- [ ] **Step 5: Implementar las aplicaciones primarias**

Perfil tendrá secciones Resumen, Capacidades, Formación y Ahora. Proyectos tendrá catálogo y detalle enlazable. Academy distinguirá formación académica y credenciales. Contacto expondrá acciones directas y seguras.

- [ ] **Step 6: Verificar pruebas, tipos y build**

Run: `npm test -- src/routing/portfolio-route.test.ts src/apps/primary-apps.test.tsx && npm run typecheck && npm run build`

Expected: PASS y build estático correcto.

- [ ] **Step 7: Commit**

```bash
git add src/routing src/apps/profile src/apps/projects src/apps/academy src/apps/contact src/shell
git commit -m "feat: add portfolio apps and deep links"
```

## Task 5: Spotlight, Mission Control y navegación avanzada

**Files:**
- Create: `src/shell/spotlight/search.ts`
- Create: `src/shell/spotlight/Spotlight.tsx`
- Create: `src/shell/mission-control/MissionControl.tsx`
- Create: `src/shell/navigation.test.tsx`
- Modify: `src/shell/desktop/TopBar.tsx`
- Modify: `src/shell/desktop/Dock.tsx`
- Modify: `src/shell/desktop/DesktopShell.tsx`

**Interfaces:**
- Consumes: `portfolioContent`, `APP_REGISTRY`, routing y gestor de ventanas.
- Produces: `SearchDocument`, `buildSearchIndex`, `searchPortfolio`, `Spotlight`, `MissionControl`.

- [ ] **Step 1: Escribir pruebas fallidas de búsqueda**

Probar que `searchPortfolio('automatizacion')` encuentra capacidades y proyectos ignorando mayúsculas/acentos; que `clientflow` devuelve el proyecto primero; y que una consulta vacía devuelve acciones principales limitadas.

- [ ] **Step 2: Escribir pruebas fallidas de navegación**

Probar abrir Spotlight por botón y `Ctrl/Cmd+K`, activar un resultado, cerrar con Escape, mostrar Mission Control, restaurar una ventana minimizada y no atrapar el foco después de cerrar overlays.

- [ ] **Step 3: Ejecutar para verificar que falla**

Run: `npm test -- src/shell/navigation.test.tsx`

Expected: FAIL porque Spotlight y Mission Control no existen.

- [ ] **Step 4: Implementar el índice y Spotlight**

Definir:

```ts
export interface SearchDocument {
  id: string;
  kind: 'app' | 'project' | 'credential' | 'skill' | 'action';
  label: string;
  description: string;
  keywords: string[];
  route: PortfolioRoute;
}
export function buildSearchIndex(content: PortfolioContent): SearchDocument[];
export function searchPortfolio(query: string, index: SearchDocument[]): SearchDocument[];
```

- [ ] **Step 5: Implementar Mission Control y accesos**

Mostrar miniaturas accesibles de todas las ventanas abiertas, incluidas minimizadas. Seleccionar una la restaura y enfoca. Integrar botones en barra y dock sin depender de hover.

- [ ] **Step 6: Verificar pruebas y tipos**

Run: `npm test -- src/shell/navigation.test.tsx && npm run typecheck`

Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add src/shell
git commit -m "feat: add spotlight and mission control"
```

## Task 6: Terminal y aplicaciones de utilidad

**Files:**
- Create: `src/apps/terminal/commands.ts`
- Create: `src/apps/terminal/TerminalApp.tsx`
- Create: `src/apps/finder/FinderApp.tsx`
- Create: `src/apps/timeline/TimelineApp.tsx`
- Create: `src/apps/monitor/SystemMonitorApp.tsx`
- Create: `src/apps/cv/CvApp.tsx`
- Create: `src/apps/settings/SettingsApp.tsx`
- Create: `src/apps/utility-apps.test.tsx`
- Create: `src/lib/optional-resource.ts`
- Modify: `src/shell/desktop/WindowLayer.tsx`

**Interfaces:**
- Consumes: contenido, routing, gestor de ventanas y preferencias visuales.
- Produces: `TerminalCommandContext`, `executeTerminalCommand`, Finder, Timeline, Monitor, CV y Ajustes.

- [ ] **Step 1: Escribir pruebas fallidas de Terminal**

Probar `help`, `whoami`, `ls`, `open projects`, `projects`, `skills`, `education`, `contact`, `appearance`, `clear`, `uptime` y comando desconocido. Afirmar que texto como `javascript:alert(1)` o `rm -rf /` solo produce salida de comando desconocido y nunca se evalúa.

- [ ] **Step 2: Escribir pruebas fallidas de utilidades**

Probar que Finder solo muestra nodos virtuales conocidos; Timeline respeta orden cronológico; Monitor etiqueta el tiempo como sesión local; CV deshabilita descarga cuando `available` es `false`; Ajustes restaura escritorio y controla movimiento/transparencia/contraste.

- [ ] **Step 3: Ejecutar para verificar que falla**

Run: `npm test -- src/apps/utility-apps.test.tsx`

Expected: FAIL porque las aplicaciones no existen.

- [ ] **Step 4: Implementar el parser seguro de Terminal**

Definir:

```ts
export interface TerminalCommandContext {
  now: number;
  sessionStartedAt: number;
  openApp(appId: AppId): void;
  navigate(route: PortfolioRoute): void;
}
export interface TerminalResult {
  lines: string[];
  clear?: boolean;
}
export function executeTerminalCommand(
  input: string,
  context: TerminalCommandContext
): TerminalResult;
```

Usar una tabla de comandos; no `eval`, `Function`, shell, red o acceso al sistema de archivos.

- [ ] **Step 5: Implementar las aplicaciones de utilidad**

Finder deriva su árbol de contenido; Timeline usa datos verificados; Monitor solo usa estado local de la aplicación; CV emplea `isOptionalResourceAvailable`; Ajustes actualiza preferencias y ofrece restauración.

- [ ] **Step 6: Verificar pruebas, tipos y build**

Run: `npm test -- src/apps/utility-apps.test.tsx && npm run typecheck && npm run build`

Expected: PASS y build correcto.

- [ ] **Step 7: Commit**

```bash
git add src/apps src/lib/optional-resource.ts src/shell/desktop/WindowLayer.tsx
git commit -m "feat: add terminal and system utilities"
```

## Task 7: Inicio adaptativo móvil

**Files:**
- Create: `src/shell/mobile/MobileShell.tsx`
- Create: `src/shell/mobile/MobileHome.tsx`
- Create: `src/shell/mobile/MobileAppView.tsx`
- Create: `src/shell/mobile/mobile-shell.test.tsx`
- Modify: `src/shell/PortfolioShell.tsx`
- Modify: `src/app.css`

**Interfaces:**
- Consumes: aplicaciones, contenido, routing y `useMediaQuery`.
- Produces: `MobileShell`, `MobileHome`, `MobileAppView` y cambio responsive preservando `PortfolioRoute`.

- [ ] **Step 1: Escribir pruebas fallidas del inicio móvil**

Probar widgets Perfil y Sistema, cuadrícula de diez aplicaciones, dock prioritario, apertura a pantalla completa y regreso al inicio mediante botón y navegación del navegador.

- [ ] **Step 2: Escribir prueba de cambio de viewport**

Empezar en `#/projects/clientflow`, cambiar el media query de escritorio a móvil y afirmar que ClientFlow sigue abierto en `MobileAppView`; volver a escritorio y afirmar que Proyectos está abierta y enfocada con geometría válida.

- [ ] **Step 3: Ejecutar para verificar que falla**

Run: `npm test -- src/shell/mobile/mobile-shell.test.tsx`

Expected: FAIL porque el shell móvil no existe.

- [ ] **Step 4: Implementar Inicio adaptativo**

Crear cabecera, widget Perfil, widget Sistema, cuadrícula y dock táctil. Las aplicaciones se renderizan a pantalla completa y comparten las mismas vistas/contenido del escritorio.

- [ ] **Step 5: Integrar cambio responsive y navegación**

`PortfolioShell` selecciona shell con media query sin alterar la ruta. No montar `react-rnd` en móvil. Controles táctiles mínimos de 44×44 px y scroll interno por aplicación.

- [ ] **Step 6: Verificar pruebas y build**

Run: `npm test -- src/shell/mobile/mobile-shell.test.tsx && npm run typecheck && npm run build`

Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add src/shell/mobile src/shell/PortfolioShell.tsx src/app.css
git commit -m "feat: add adaptive mobile home"
```

## Task 8: E2E, accesibilidad, resiliencia y pulido final

**Files:**
- Create: `playwright.config.ts`
- Create: `tests/e2e/desktop.spec.ts`
- Create: `tests/e2e/mobile.spec.ts`
- Create: `tests/e2e/accessibility.spec.ts`
- Modify: `package.json`
- Modify: `src/design-system/glass.css`
- Modify: `src/design-system/controls.css`
- Modify: files identified by failing tests only

**Interfaces:**
- Consumes: aplicación completa de Tasks 1–7.
- Produces: suite E2E y versión local verificable.

- [ ] **Step 1: Configurar Playwright y escribir recorridos fallidos de escritorio**

`desktop.spec.ts` debe probar arranque, Perfil visible, abrir Proyectos, mover una ventana, minimizar/restaurar, Mission Control, Spotlight, Terminal y enlace directo a ClientFlow.

- [ ] **Step 2: Escribir recorridos fallidos de móvil**

`mobile.spec.ts` debe probar Inicio adaptativo, widgets, abrir Perfil y Proyectos, volver al inicio, enlace directo y rotación simulada.

- [ ] **Step 3: Escribir pruebas fallidas de accesibilidad y fallbacks**

`accessibility.spec.ts` debe ejecutar axe en home, Perfil, Proyectos, Spotlight y Terminal; navegar por teclado; emular movimiento reducido y comprobar que no aparece arranque animado; forzar clase sin blur y comprobar contraste/legibilidad estructural.

- [ ] **Step 4: Ejecutar E2E para observar fallos reales**

Run: `npx playwright install chromium && npm run test:e2e`

Expected: al menos una prueba falla antes del último pulido o revela selectores/estados aún no preparados.

- [ ] **Step 5: Corregir únicamente los fallos observados y pulir Crystal Day**

Aplicar cambios mínimos en los componentes responsables. Confirmar duraciones de 160–320 ms, arranque de 600–900 ms, foco visible, superficies opacas fallback y ausencia de enlaces rotos.

- [ ] **Step 6: Ejecutar validación completa**

Run: `npm test && npm run typecheck && npm run build && npm run test:e2e`

Expected: unit/component tests PASS, TypeScript código 0, build código 0 y Playwright PASS.

- [ ] **Step 7: Revisar el build local sin desplegar**

Run: `npm run preview -- --host 127.0.0.1`

Expected: la versión de producción local conserva escritorio vivo, rutas directas, Inicio adaptativo y preferencias; no se inicia ninguna publicación.

- [ ] **Step 8: Commit**

```bash
git add package.json package-lock.json playwright.config.ts tests src
git commit -m "test: verify jmdcore os experience"
```

## Verificación final y entrega local

- [ ] Confirmar `git status --short` limpio salvo archivos locales deliberadamente ignorados.
- [ ] Registrar comandos y resultados exactos de validación.
- [ ] Entregar la ruta local, el comando `npm run dev` y el estado de cualquier dato pendiente —especialmente CV, cursos e imágenes—.
- [ ] No ejecutar `git push`, workflows, publicación ni cambios DNS.

