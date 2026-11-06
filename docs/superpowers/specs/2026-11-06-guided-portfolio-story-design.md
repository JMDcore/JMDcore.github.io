# JMDCore Guided Portfolio Story Design

## Intent

Convertir el prototipo local de JMDCore OS en una presentación profesional que explique rápidamente quién es José Miguel, qué construye y cómo comprobarlo, sin inventar experiencia, resultados, cursos ni enlaces que todavía no se hayan facilitado.

## Goals

- Hacer que Perfil y Proyectos comuniquen evidencia y contexto antes que decoración.
- Añadir una visita guiada opcional que utilice las aplicaciones y rutas reales del sistema.
- Mantener una experiencia clara para visitantes no técnicos, tanto en escritorio como en móvil.
- Preservar Crystal Day, las preferencias de accesibilidad y la navegación normal.

## Non-goals

- Publicar o modificar `jmdcore.com`.
- Crear un CV descargable sin el documento real.
- Añadir cursos, métricas de impacto, clientes, fechas o resultados no verificados.
- Introducir autoplay, audio, telemetría o un backend.

## Constraints

- La experiencia seguirá siendo local y en español.
- La visita nunca se inicia automáticamente y siempre puede cerrarse.
- Cada paso debe activar una ruta real; no habrá pantallas de demostración separadas del portfolio.
- El modo de movimiento reducido debe eliminar transiciones no esenciales.
- Las mejoras editoriales solo usarán datos ya presentes en `portfolioContent` o valores derivados de sus colecciones.

## Approaches considered

### 1. Película automática del escritorio

Abre ventanas y cambia de sección con temporizadores. Es llamativa, pero puede resultar intrusiva, dificulta la lectura y entra en conflicto con movimiento reducido.

### 2. Visita guiada controlada por el visitante — selected

Un panel flotante explica un paso cada vez y, al avanzar, abre y enfoca Perfil, Proyectos, Academy y Contacto. Conserva la sensación de sistema operativo, permite leer a cada ritmo y funciona con teclado y lector de pantalla.

### 3. Página independiente tipo presentación

Sería sencilla de mantener, pero duplicaría contenido y apartaría al visitante del concepto de escritorio vivo.

## Experience

El escritorio ofrece `Descubrir JMDCore` en la barra superior y el inicio móvil lo muestra como acción principal. Al activarlo aparece un diálogo compacto con progreso, título, explicación y controles Anterior, Siguiente y Cerrar. El primer paso presenta la experiencia; los pasos siguientes activan Perfil, ClientFlow dentro de Proyectos, Academy y Contacto. El último paso ofrece abrir el correo y termina la visita.

Perfil añadirá un resumen de evidencia derivado del contenido real: número de proyectos documentados, capacidades descritas y credenciales verificadas. Proyectos se presentará explícitamente como caso de estudio, con posición dentro de la colección, problema, solución, arquitectura y disponibilidad del repositorio sin fingir enlaces ausentes.

## Accessibility and failure behavior

- El diálogo usa nombre accesible, foco inicial, cierre con Escape y devolución del foco al botón que lo abrió.
- Los controles indican el paso actual y los botones no dependen del color.
- La navegación continúa funcionando si se cierra la visita a mitad.
- En móvil, el diálogo permanece por encima de la aplicación activada y permite continuar o salir.
- Sin JavaScript no existe experiencia OS; no se amplía ese alcance en esta fase.

## Content still required from the owner

Una fase posterior sustituirá los huecos intencionales con CV real, más credenciales, capturas de proyectos y cualquier dato de resultados que José Miguel pueda confirmar.
