# JMDCore Logo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Aplicar la identidad `jmd.core()` y el símbolo Execution Core de forma consistente dentro de JMDCore OS, en el navegador, al instalar la web y al compartirla.

**Architecture:** Un componente SVG reutilizable será la fuente visual dentro de React, con variantes `symbol` y `wordmark`. Los puntos de entrada que no ejecutan React usarán SVG equivalentes en `public/`; el script existente rasterizará los iconos y la tarjeta social para garantizar tamaños reproducibles.

**Tech Stack:** React 19, TypeScript, SVG, CSS, Vitest, Testing Library, Playwright para rasterización.

**Spec:** `docs/superpowers/specs/2026-11-30-jmdcore-logo-design.md`

## Global Constraints

- El wordmark visible es `jmd.core()` y el símbolo reducido es Execution Core: corchetes angulares blancos, núcleo verde y contenedor oscuro.
- La versión oscura es la principal y debe seguir siendo legible a 16 px.
- No se cambia la paleta general de Crystal Day ni se añade animación permanente.
- Se mantienen textos accesibles para lectores de pantalla aunque el SVG sea decorativo.

## Review Focus

- Un favicon de 16 px debe conservar dos corchetes diferenciables y un núcleo central visible; lo cubre la inspección de los SVG y el test de metadatos de Task 3.
- Los SVG repetidos no deben introducir IDs de pintura duplicados; el componente usa colores directos y Task 1 lo renderiza varias veces.
- La barra superior no debe aumentar de altura ni desplazar los menús; Task 2 lo fija con dimensiones CSS y una prueba de estructura.
- La pantalla de arranque y la cabecera móvil deben conservar sus nombres accesibles; Task 2 prueba los textos y roles existentes.
- Los PNG instalables y sociales deben regenerarse con dimensiones exactas; Task 3 valida cabeceras y tamaños binarios.

---

### Task 1: Componente de marca reutilizable

**Files:**
- Create: `src/design-system/BrandMark.tsx`
- Create: `src/design-system/brand-mark.test.tsx`
- Modify: `src/app.css`

**Interfaces:**
- Produces: `BrandMark({ variant, className, title }: { variant: 'symbol' | 'wordmark'; className?: string; title?: string }): JSX.Element`
- Consumes: Ninguna interfaz nueva.

- [ ] **Step 1: Escribir las pruebas fallidas del componente**

Probar que `symbol` contiene un SVG marcado con `data-brand-mark="symbol"`, dos trazos angulares y el núcleo verde; que `wordmark` expone visualmente `jmd.core()`; que varios símbolos no generan IDs SVG duplicados; y que `title` crea un nombre accesible mientras su ausencia mantiene el gráfico decorativo.

- [ ] **Step 2: Ejecutar la prueba y verificar el fallo**

Run: `npm test -- src/design-system/brand-mark.test.tsx`

Expected: FAIL porque `BrandMark.tsx` todavía no existe.

- [ ] **Step 3: Implementar `BrandMark` y sus estilos base**

Construir las dos variantes con geometría SVG directa, `currentColor` solo para los elementos blancos y valores fijos `#63d8a3` y `#10151d` para núcleo y fondo. Añadir clases de tamaño sin animación permanente.

- [ ] **Step 4: Ejecutar la prueba y verificar que pasa**

Run: `npm test -- src/design-system/brand-mark.test.tsx`

Expected: PASS.

### Task 2: Integración en la interfaz de JMDCore OS

**Files:**
- Modify: `src/shell/desktop/TopBar.tsx`
- Modify: `src/shell/desktop/BootScreen.tsx`
- Modify: `src/shell/mobile/MobileHome.tsx`
- Modify: `src/app.css`
- Modify: pruebas existentes de shell y navegación que cubran estos componentes.

**Interfaces:**
- Consumes: `BrandMark` de Task 1.
- Produces: Marca visible en barra superior, arranque y cabecera móvil sin cambiar las APIs de esos componentes.

- [ ] **Step 1: Escribir pruebas fallidas de integración**

Probar que la barra superior y el arranque contienen `data-brand-mark="symbol"`, que desaparece el marcador textual aislado `JM`, y que la cabecera móvil conserva “JMDCore OS” junto al símbolo.

- [ ] **Step 2: Ejecutar las pruebas afectadas y verificar el fallo**

Run: `npm test -- src/shell/desktop src/shell/mobile`

Expected: FAIL porque los componentes siguen mostrando `JM` o no incluyen la marca.

- [ ] **Step 3: Sustituir marcadores y ajustar dimensiones**

Usar `BrandMark variant="symbol"` en los tres puntos. Mantener la barra a 30 px, limitar el símbolo superior a 17 px, usar 76 px en el arranque y 34 px en móvil, preservando los textos accesibles actuales.

- [ ] **Step 4: Ejecutar las pruebas afectadas y verificar que pasan**

Run: `npm test -- src/shell/desktop src/shell/mobile`

Expected: PASS.

### Task 3: Favicon, instalación y tarjeta social

**Files:**
- Modify: `public/favicon.svg`
- Modify: `public/apple-touch-icon.svg`
- Create: `public/app-icon-192.png`
- Create: `public/app-icon-512.png`
- Modify: `public/apple-touch-icon.png`
- Modify: `public/jmdcore-social-card.svg`
- Modify: `public/jmdcore-social-card.png`
- Modify: `public/site.webmanifest`
- Modify: `scripts/generate-social-card.mjs`
- Modify: `src/seo/metadata.test.ts`

**Interfaces:**
- Consumes: Geometría y colores definidos en Task 1.
- Produces: Recursos estáticos referenciados por `index.html` y `site.webmanifest`.

- [ ] **Step 1: Ampliar las pruebas de identidad instalable**

Probar que `favicon.svg` contiene `data-brand="execution-core"`; que el manifiesto declara iconos PNG de 192 y 512 px; que esos PNG, el Apple Touch Icon y la tarjeta social tienen dimensiones exactas; y que el SVG social contiene el texto `jmd.core()`.

- [ ] **Step 2: Ejecutar la prueba y verificar el fallo**

Run: `npm test -- src/seo/metadata.test.ts`

Expected: FAIL porque los nuevos iconos y la identidad Execution Core todavía no existen.

- [ ] **Step 3: Actualizar SVG, manifiesto y generador**

Aplicar Execution Core a los iconos, incorporar el wordmark en la tarjeta social y extender `generate-social-card.mjs` para generar PNG de 180, 192, 512 y 1200×630 desde sus SVG correspondientes.

- [ ] **Step 4: Regenerar los recursos rasterizados**

Run: `node scripts/generate-social-card.mjs`

Expected: cuatro PNG creados o actualizados con las dimensiones declaradas.

- [ ] **Step 5: Ejecutar la prueba de metadatos**

Run: `npm test -- src/seo/metadata.test.ts`

Expected: PASS.

### Task 4: Verificación completa

**Files:**
- Verify only.

**Interfaces:**
- Consumes: Tasks 1–3.
- Produces: Una compilación local lista para revisión visual, sin despliegue.

- [ ] **Step 1: Ejecutar todas las pruebas**

Run: `npm test`

Expected: todas las pruebas pasan sin fallos.

- [ ] **Step 2: Compilar producción**

Run: `npm run build`

Expected: TypeScript y Vite terminan con código 0 e incluyen los recursos de marca.

- [ ] **Step 3: Revisar visualmente los tres tamaños**

Comprobar el favicon de 16 px, la barra superior y el arranque en escritorio, además de la cabecera móvil y la tarjeta social renderizada. Confirmar contraste, ausencia de desbordamientos y coherencia con Crystal Day.

