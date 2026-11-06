# JMDCore OS — diseño de la versión local

Fecha: 2026-11-06  
Estado: listo para aprobación  
Ámbito: prototipo local funcional; no incluye despliegue ni sustitución de jmdcore.com

## Intención

Transformar el portfolio de José Miguel Díaz en **JMDCore OS**, una experiencia web inspirada en la precisión y fluidez de macOS que haga pensar a cualquier visitante —técnico o no— que su autor domina profundamente la tecnología y sabe presentarla con criterio profesional.

La experiencia no será una copia literal de macOS ni una colección de efectos decorativos. Será un sistema visual propio, reconocible como JMDCore, donde el CV, los proyectos, la formación y las capacidades técnicas se presentan como aplicaciones conectadas dentro de un escritorio vivo.

## Objetivos

- Causar una primera impresión memorable sin sacrificar claridad ni profesionalidad.
- Permitir que una persona no técnica entienda rápidamente quién es José Miguel, qué construye y cómo contactar con él.
- Recompensar la exploración técnica con ventanas reales, terminal funcional, búsqueda, atajos y pequeños detalles ocultos.
- Convertir el perfil y el CV en contenido vivo, fácil de ampliar con nuevos cursos, proyectos y credenciales.
- Ofrecer una experiencia excelente tanto en escritorio como en móvil, con interacciones específicas para cada formato.
- Mantener el resultado estático y desplegable posteriormente en el hosting actual, sin exigir backend para la primera versión.

## No objetivos de esta versión

- Desplegar, publicar o reemplazar jmdcore.com.
- Incorporar autenticación, cuentas de usuario, base de datos o CMS.
- Mostrar telemetría real del servidor, disponibilidad real de servicios o datos privados.
- Construir un clon exacto de macOS o utilizar recursos propietarios de Apple.
- Crear un entorno de escritorio genérico capaz de ejecutar aplicaciones arbitrarias.
- Añadir 3D pesado o WebGL si no contribuye directamente a la experiencia y al rendimiento.
- Inventar experiencia profesional, cursos, métricas, clientes, disponibilidad o credenciales que no estén verificadas.

## Antiobjetivos

El resultado se considerará fallido aunque funcione técnicamente si:

- parece una plantilla, un juguete o una imitación barata de macOS;
- los efectos dificultan encontrar el perfil, los proyectos o el contacto;
- la carga inicial, las animaciones o el movimiento hacen que la interfaz se sienta lenta;
- la experiencia móvil es simplemente el escritorio encogido;
- se muestran estados “en vivo” que en realidad son datos inventados;
- la aplicación no puede usarse con teclado, movimiento reducido o pantallas pequeñas;
- el contenido real queda subordinado a la decoración.

## Restricciones y estado actual

- El trabajo se realizará en una copia local aislada de `JMDcore/JMDcore.github.io`.
- El repositorio público clonado contiene actualmente un `index.html` mínimo y no impone una arquitectura previa.
- El prototipo debe ejecutarse localmente y no tendrá automatización de despliegue.
- Se reutilizará únicamente información pública y verificable del sitio actual y del perfil público de JMDCore.
- Los cursos, documentos o datos todavía no facilitados se representarán mediante estructuras preparadas para completarlos, no mediante afirmaciones ficticias.
- La experiencia debe seguir siendo estática para conservar una ruta de despliegue simple en GitHub Pages o alojamiento equivalente.
- Para contenido inicial, la prioridad será: información publicada en jmdcore.com, repositorios públicos del autor y perfil público de GitHub. Si dos fuentes entran en conflicto, se conservará el dato del sitio actual o se marcará como pendiente de revisión en vez de adivinar.
- El constructor preparará un inventario breve de textos, enlaces e imágenes obtenidos de esas fuentes. Los recursos que falten —incluido el PDF definitivo del CV— quedarán como ausentes de forma explícita.
- La primera versión será únicamente en español. Los textos profesionales se mantendrán centralizados en los módulos de contenido, pero no se añadirá todavía infraestructura de internacionalización, selector de idioma ni rutas localizadas.

## Enfoques considerados

### 1. JMDCore OS completo

Toda la web es un escritorio con aplicaciones, ventanas y navegación propias. Produce la experiencia más distintiva y permite demostrar interacción, arquitectura y atención al detalle. Su riesgo principal es ocultar el contenido tras una metáfora poco familiar, por lo que necesita una composición inicial clara y accesos directos evidentes.

**Elegido**, con escritorio vivo, ventana Perfil protagonista y navegación libre.

### 2. Portfolio convencional con modo OS

Una portada tradicional presenta el perfil y ofrece un botón para entrar al sistema operativo. Facilita la lectura lineal y reduce el riesgo de navegación, pero convierte la idea especial en una demostración secundaria y reduce el impacto inicial.

**Descartado** porque no cumple tan bien el objetivo de causar una impresión tecnológica inmediata.

### 3. Simulación visual estática de un escritorio

Imita el aspecto de un sistema operativo sin un gestor real de ventanas ni aplicaciones funcionales. Es más rápida de construir y más fácil de mantener, pero el visitante descubre pronto que la interfaz es decorativa.

**Descartado** porque perjudicaría precisamente la percepción de dominio técnico buscada.

## Dirección visual elegida

### Crystal Day

- Fondo luminoso con azules fríos, cian, lavanda y gradientes suaves.
- Superficies de cristal translúcido con desenfoque, saturación contenida y bordes finos.
- Sombras amplias y suaves para dar profundidad sin aspecto recargado.
- Tipografía de sistema de alta legibilidad y jerarquía editorial.
- Iconos propios de JMDCore, con volumen sutil y lenguaje visual consistente.
- Controles de ventana familiares, pero sin copiar recursos o marcas de Apple.
- Animaciones basadas principalmente en opacidad, escala y transformaciones para conservar fluidez.
- Sonido desactivado por defecto; podrá activarse en Ajustes si se añade posteriormente.

La interfaz tendrá personalidad propia. “Inspirada en macOS” describe el nivel de pulido, la materialidad y el comportamiento, no una reproducción exacta.

Los mockups aprobados de Crystal Day, Escritorio vivo e Inicio adaptativo están conservados en la sesión local de brainstorming situada en `../.superpowers/brainstorm/1551-1793976004/content/`. Antes de extender el diseño a todas las aplicaciones se implementará y revisará visualmente el shell principal como checkpoint de fidelidad.

## Experiencia de entrada en escritorio

La página comienza con una transición de arranque breve, de aproximadamente 600–900 ms. Se omite en visitas repetidas durante la misma sesión y desaparece por completo cuando el visitante prefiere movimiento reducido.

Después aparece un **escritorio vivo** ya compuesto:

- una ventana **Perfil** abierta y en primer plano;
- un widget de actividad o estado actual con información verificable;
- un acceso visual a un proyecto destacado;
- una nota “Ahora mismo” con la situación actual;
- accesos de escritorio limitados para no generar desorden;
- barra superior y dock funcionales.

La composición debe parecer usada y viva, pero estará cuidadosamente ordenada. El visitante podrá cerrar, mover o minimizar elementos sin perder una ruta evidente hacia Perfil, Proyectos y Contacto.

## Experiencia móvil elegida

En móvil se utilizará **Inicio adaptativo**, no ventanas de escritorio reducidas:

- cabecera compacta con identidad JMDCore;
- widgets de Perfil y estado actual;
- cuadrícula táctil de aplicaciones;
- dock compacto con las aplicaciones prioritarias;
- cada aplicación se abre a pantalla completa;
- regreso al inicio mediante un control siempre disponible y navegación del navegador compatible;
- gestos y transiciones táctiles sencillas, sin depender exclusivamente del arrastre.

El contenido será el mismo que en escritorio, pero la navegación y la composición se adaptarán al dispositivo.

## Aplicaciones

### Perfil — aplicación protagonista

Funciona como CV interactivo y primera explicación del portfolio. Incluirá:

- resumen personal;
- foco actual y disponibilidad;
- capacidades principales;
- formación académica;
- proyectos destacados;
- enlaces a GitHub, LinkedIn y contacto;
- acceso al CV formal cuando exista un archivo real disponible.

La ausencia temporal de un PDF no debe producir un enlace roto. El botón de descarga solo se habilitará cuando el archivo esté presente.

### Proyectos

Catálogo de proyectos reales con vistas de resumen y detalle. La primera carga utilizará la información pública disponible de ClientFlow, ChangeLens y HookShield, revisándola contra las fuentes existentes antes de mostrarla.

Cada proyecto podrá incluir problema, solución, arquitectura, stack, decisiones, estado, capturas y enlaces públicos. No se afirmarán capacidades no verificadas.

### Academy

Formación académica, cursos y credenciales verificables. El modelo de datos permitirá añadir elementos sin modificar componentes. Cada entrada tendrá emisor, área, fecha o estado, enlace de verificación y opcionalmente credencial visual.

### Terminal

Terminal segura ejecutada completamente en el navegador. No ejecutará comandos del sistema ni aceptará código arbitrario. Comandos iniciales:

- `help`
- `whoami`
- `ls`
- `open <app>`
- `projects`
- `skills`
- `education`
- `contact`
- `appearance` — abre Ajustes
- `clear`
- `uptime` — tiempo de la sesión local, claramente etiquetado

Podrá contener easter eggs discretos que no sean necesarios para navegar.

### System Monitor

Mostrará información honesta sobre el propio portfolio: aplicaciones abiertas, tiempo de sesión, tamaño del viewport, preferencia de movimiento y tecnologías empleadas. No simulará CPU, memoria, tráfico ni disponibilidad del servidor como datos reales.

### Finder

Árbol virtual que organiza Perfil, Proyectos, Academy, CV y documentos públicos. Los archivos son representaciones navegables del contenido del portfolio, no acceso al sistema de archivos del servidor o del visitante.

### Timeline

Hitos académicos, proyectos, cursos y evolución de JMDCore ordenados cronológicamente. Solo contendrá fechas y hechos verificados.

### CV

Visor del CV formal con descarga cuando se proporcione el archivo definitivo. Mientras no exista, explicará que el perfil interactivo contiene la información disponible y no ofrecerá una descarga falsa.

### Contacto

Correo, GitHub y LinkedIn con acciones claras. No enviará formularios a un backend en la primera versión; utilizará enlaces directos seguros.

### Ajustes

Controlará movimiento, transparencias, contraste y restauración del escritorio. La preferencia de movimiento del sistema operativo tendrá prioridad y el usuario podrá reducir aún más los efectos.

## Gestor de ventanas

En escritorio, cada aplicación se ejecutará dentro de una ventana gestionada por el shell:

- abrir y enfocar;
- mover dentro de límites visibles;
- redimensionar con tamaño mínimo por aplicación;
- minimizar al dock;
- maximizar y restaurar;
- cerrar y volver a abrir;
- mantener orden de apilamiento;
- recordar posición y tamaño de forma local y versionada;
- recuperar ventanas que queden fuera del viewport después de un cambio de resolución;
- presentar pestañas internas solo en aplicaciones que las necesiten.

La persistencia entre recargas incluirá geometría de ventanas y preferencias, pero no aplicaciones abiertas, minimización, maximización, foco ni orden de apilamiento. Cada sesión nueva recuperará la composición de escritorio vivo aprobada; durante la sesión actual sí se conservará el estado completo.

La barra superior reflejará la aplicación activa. El dock mostrará aplicaciones abiertas y enfocadas. Mission Control ofrecerá una vista clara de todas las ventanas. Spotlight buscará aplicaciones, proyectos, tecnologías, cursos y acciones.

## Interacción, movimiento y accesibilidad

- Animaciones de 160–320 ms para acciones normales; solo el arranque podrá ser ligeramente más largo.
- Movimiento basado en transformaciones y opacidad para evitar saltos de layout.
- `prefers-reduced-motion` desactiva arranque, escalas pronunciadas y desplazamientos no esenciales.
- Navegación completa por teclado, orden de foco lógico y foco visible.
- Atajos documentados y nunca como único método de acceso.
- Contraste comprobado sobre cada superficie translúcida.
- Textos y controles con objetivos táctiles suficientes.
- Uso correcto de botones, diálogos y roles accesibles; no se convertirá todo en elementos genéricos clicables.
- Si el desenfoque no está disponible, las superficies tendrán un color opaco de respaldo.

El objetivo de accesibilidad será WCAG 2.2 AA en los recorridos y componentes principales. La matriz de compatibilidad cubrirá las dos versiones estables más recientes de Chrome, Edge, Firefox y Safari, además de Safari en iOS y Chrome en Android dentro de ese mismo criterio.

## Rutas e historial

Las aplicaciones y los detalles de proyecto tendrán URLs enlazables mediante routing compatible con hosting estático. Abrir una aplicación o un proyecto actualizará el historial sin recargar la página. Atrás y Adelante restaurarán el estado navegable tanto en escritorio como en móvil; los cambios puramente visuales de una ventana —posición, tamaño o foco— no crearán entradas de historial.

La URL base abrirá la composición de escritorio vivo o el Inicio adaptativo según el dispositivo. Una ruta directa abrirá además la aplicación o el detalle correspondiente.

## Arquitectura propuesta

### Base técnica

- Vite
- React con TypeScript
- Zustand para estado del shell y del gestor de ventanas
- Motion para transiciones y gestos controlados
- CSS Modules o estilos por componente con variables CSS globales para los tokens Crystal Day
- Lucide como base de iconos utilitarios, complementado por iconos propios de aplicaciones
- Vitest y Testing Library para lógica y componentes
- Playwright para recorridos críticos en escritorio y móvil

Se elige React porque casi toda la experiencia es estado interactivo compartido. Vite mantiene el proyecto estático, rápido en desarrollo y compatible con un despliegue posterior sencillo.

### Estructura conceptual

- `shell/`: escritorio, barra superior, dock, Spotlight, Mission Control y adaptación móvil.
- `window-manager/`: modelo, acciones, restricciones, persistencia y componentes de ventana.
- `apps/`: una carpeta por aplicación con su vista y metadatos.
- `content/`: proyectos, formación, timeline, enlaces y perfil en datos tipados.
- `design-system/`: tokens, superficies de cristal, botones, iconos y primitivas accesibles.
- `lib/`: almacenamiento versionado, búsqueda y utilidades.
- `tests/`: pruebas de recorridos e integración cuando no pertenezcan a un módulo concreto.

### Estado y persistencia

El estado global incluirá aplicaciones abiertas, ventana enfocada, orden, geometría, minimización y preferencias. El contenido profesional permanecerá en módulos de datos tipados, separado del estado del shell.

Solo se persistirán preferencias y geometría de ventanas en `localStorage`, con versión de esquema. No se guardarán datos sensibles. Siempre existirá una acción “Restaurar escritorio”.

## Gestión de errores

- Un error en una aplicación no debe inutilizar todo el escritorio; cada aplicación tendrá un límite de error con opción de reabrirla.
- Los enlaces y recursos opcionales tendrán estados ausente y no disponible explícitos.
- La persistencia inválida se descartará y recuperará la composición predeterminada.
- Las funciones no soportadas por el navegador, como `backdrop-filter`, tendrán degradación visual controlada.
- La terminal rechazará comandos desconocidos con ayuda breve y nunca evaluará texto como código.

## Estrategia de pruebas

### Pruebas unitarias

- abrir, enfocar, minimizar, maximizar, restaurar y cerrar ventanas;
- límites de movimiento y redimensionado;
- migración y recuperación de estado persistido;
- búsqueda de Spotlight;
- análisis y respuesta de comandos de Terminal;
- contenido tipado sin enlaces obligatorios vacíos.

### Pruebas de componentes

- interacción con los controles de ventana por ratón y teclado;
- dock, barra superior, pestañas y Ajustes;
- estados sin CV o sin credencial visual;
- preferencia de movimiento reducido.

### Pruebas de navegador

- primera visita en escritorio: arranque, Perfil, dock y ventanas;
- abrir Proyectos, minimizar, restaurar y usar Mission Control;
- buscar y abrir contenido mediante Spotlight;
- ejecutar comandos seguros en Terminal;
- primera visita móvil: inicio adaptativo, abrir aplicación y regresar;
- viewport pequeño, cambio de orientación y ausencia de `backdrop-filter`;
- revisión básica de accesibilidad y navegación por teclado.

## Fases de construcción

1. Base del proyecto, tokens Crystal Day y datos tipados.
2. Shell de escritorio y gestor de ventanas.
3. Perfil, Proyectos, Academy y Contacto con contenido real.
4. Dock, barra superior, Spotlight, Mission Control y Terminal.
5. Finder, Timeline, System Monitor, CV y Ajustes.
6. Inicio adaptativo móvil.
7. Animación, accesibilidad, rendimiento, pruebas y pulido final.

## Criterios de aceptación de la versión local

- El proyecto se instala, ejecuta y compila localmente sin depender de servicios externos privados.
- La primera pantalla coincide con Crystal Day y el concepto de escritorio vivo aprobado.
- Perfil es la aplicación protagonista y funciona como CV interactivo.
- Las ventanas responden a abrir, enfocar, mover, redimensionar, minimizar, maximizar, restaurar y cerrar.
- El dock, Spotlight, Mission Control y Terminal realizan acciones reales dentro de la aplicación.
- El móvil utiliza Inicio adaptativo y aplicaciones a pantalla completa.
- El contenido presentado es real o está identificado claramente como pendiente, nunca inventado.
- La experiencia puede usarse con teclado y movimiento reducido.
- Las pruebas de lógica y los recorridos críticos pasan.
- No se realiza ningún despliegue ni cambio en jmdcore.com.

## Decisiones dejadas al constructor

- Nombres exactos de componentes y organización interna mientras respeten la arquitectura conceptual.
- Valores finales de espaciado, desenfoque y duración dentro de los rangos definidos.
- Iconografía concreta siempre que sea coherente, accesible y no copie recursos propietarios.
- Selección de los easter eggs de Terminal, siempre discretos y seguros.
- Ajustes de composición necesarios para viewports intermedios.

