# Agent Studio 3D — diseño de integración

## Intención

Sustituir por completo la oficina 2D actual por una escena WebGL tridimensional
que demuestre capacidad técnica y resulte atractiva incluso para visitantes no
técnicos. La ventana seguirá representando cómo distintas especialidades de IA
colaboran, pero el valor principal estará en observar la simulación, no en leer
un panel de datos.

## Objetivos

- Renderizar una oficina 3D real con cámara isométrica, geometría, iluminación,
  sombras y profundidad.
- Mostrar siete agentes reconocibles que caminan, trabajan, se reúnen y descansan
  según la fase de la misión.
- Permitir seleccionar agentes, mover la cámara suavemente hacia ellos y hacer
  zoom o desplazar la escena dentro de la ventana.
- Conservar las misiones de producto, seguridad y automatización como motor de
  los cambios de estado.
- Integrarse visualmente con JMDCore OS sin cubrir la escena con un dashboard.
- Mantener la experiencia local y no desplegarla.

## No objetivos

- No conectar todavía proveedores o APIs de IA reales.
- No ejecutar tareas, comandos ni procesos externos.
- No incorporar el backend, editor o sistema de cuentas de otro proyecto.
- No alterar la composición inicial del escritorio ni otras ventanas.

## Antirresultados

- Una imagen plana con personajes superpuestos.
- Movimientos lineales o teletransportes que parezcan una demo improvisada.
- Una escena 3D vacía, excesivamente blanca o con etiquetas dominando la vista.
- Añadir controles técnicos que un visitante normal no comprenda.

## Enfoques considerados

1. **Agent Hive, seleccionado.** Componente React/Three.js MIT, geometría
   procedural, personajes animados, navegación, estados y ciclo lumínico. Es la
   base más fácil de integrar sin heredar un servidor ni modelos con licencias
   restrictivas.
2. **Roving Office.** Más cinematográfico y con un sistema de entrada/salida muy
   avanzado, pero acoplado a una aplicación y servidor mucho mayores. Extraerlo
   supondría mantener una bifurcación extensa.
3. **Munizada Agent Office.** Integración React Three Fiber limpia, aunque su
   dirección visual es demasiado minimalista para el efecto buscado.

## Diseño elegido

### Escena

Se integrará `agent-hive` fijado a una revisión conocida junto con `three`. La
escena utilizará un layout propio formado por tres áreas conectadas: estudio
principal, laboratorio/servidores y reunión/café. Los colores serán carbón,
azul nocturno y verde esmeralda, con madera cálida en el mobiliario. La hora se
fijará en una franja de atardecer para obtener contraste, luces encendidas y
sombras legibles de forma consistente.

El render ocupará prácticamente toda la ventana. Un encabezado de cristal muy
compacto contendrá el nombre de la misión, selector de misión, pausa y reinicio.
La selección de un personaje mostrará una única ficha flotante pequeña. No se
mantendrán la línea temporal grande ni el fondo rasterizado actual.

### Agentes y movimiento

Los siete agentes actuales se mapearán a estados nativos de Agent Hive:

- especialidad activa → `running`, camina a su puesto y trabaja;
- coordinación o revisión → `awaiting_approval`, camina a reunión;
- especialidad inactiva → `idle`, se desplaza al café;
- reinicio de misión → secuencia escalonada de cambios de estado;
- selección → anillo de selección y movimiento suave de cámara.

ChatGPT actuará como `chief`; Codex, Claude Code, DeepSeek, Gemini, Perplexity y
GitHub Copilot ocuparán zonas relacionadas con ingeniería, arquitectura,
análisis, contexto, investigación e integración. Los nombres y modelos se
mostrarán mediante las etiquetas nativas reducidas, sin logos comerciales.

### Integración y accesibilidad

La escena se envolverá en un componente que crea y destruye correctamente el
contexto WebGL cuando la ventana se abre o cierra. Se conservará una capa DOM
accesible para misiones, pausa y selección de los siete agentes. Si WebGL no
está disponible, se mostrará una alternativa breve y funcional en lugar de una
ventana vacía.

### Rendimiento

- límite de 30 FPS dentro de la ventana;
- sombras activas, bloom adaptativo solo cuando el motor lo mantenga;
- pausa al ocultarse la pestaña gestionada por Agent Hive;
- `prefers-reduced-motion` respetado;
- eliminación de los 3 MB del fondo generado y de los sprites 2D actuales;
- liberación del renderer y del contexto al desmontar.

## Verificación

- Pruebas unitarias del mapeo misión → estados de agentes.
- Prueba de integración de apertura, misión, selección, pausa y fallback WebGL.
- Suite completa y build de producción.
- Revisión visual en la ventana real: entrada, desplazamiento, cámara,
  selección, cambio de misión, redimensionado y reapertura.
- Confirmación de que Perfil, Proyectos y Academy conservan su estado inicial.

## Licencias

Se conservarán los avisos MIT de Agent Hive y Three.js. Los recursos 2D de
Pixel Office dejarán de distribuirse al eliminarse sus sprites del proyecto.
