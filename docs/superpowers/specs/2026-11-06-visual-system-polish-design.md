# JMDCore OS Visual System Polish Design

## Intent

Eliminar la sensación de prototipo generado y convertir el escritorio local en una interfaz con dirección de arte propia: ventanas protagonistas, iconografía coherente, movimiento visible y controles de barra superior que realmente operan el sistema.

## Goals

- Dar a Perfil y Proyectos presencia inicial con ventanas grandes y solapadas.
- Sustituir los iconos genéricos por una familia vectorial Crystal diseñada para JMDCore OS.
- Añadir movimiento coordinado a ventanas, dock, fondos y menús sin convertir la experiencia en una demostración ruidosa.
- Hacer funcionales Archivo, Ventana y Ayuda mediante acciones reales del gestor de ventanas.
- Mantener teclado, lectores de pantalla, movimiento reducido y móvil en buen estado.

## Non-goals

- Añadir contenido profesional nuevo, capturas de proyectos o el CV final.
- Copiar recursos, marcas o iconos propietarios de Apple.
- Añadir WebGL, una escena 3D o audio en esta fase.
- Desplegar, publicar, hacer push o modificar `jmdcore.com`.

## Approaches considered

### 1. Pulido superficial con CSS

Mantener componentes e iconos actuales y aumentar sombras, tamaños y transiciones. Es rápido, pero no corrige la sensación de sistema armado con piezas genéricas.

### 2. Sistema visual e interactivo coherente — selected

Crear una familia de iconos SVG propia, componer las ventanas como capas grandes, unificar el movimiento y conectar los menús al mismo estado de escritorio. Exige más trabajo, pero cada detalle refuerza la misma dirección de producto.

### 3. Experiencia teatral con WebGL y 3D

Puede ser espectacular, pero compite con el portfolio, aumenta peso y complejidad y no arregla primero los controles básicos que ahora se sienten vacíos.

## Window composition

En un escritorio de 1440 × 900, Perfil ocupará aproximadamente 980 × 700 px, Proyectos 940 × 660 px y Monitor 420 × 330 px. Las tres ventanas se solaparán de forma deliberada: Perfil será la capa enfocada, mientras Proyectos y Monitor asoman lo suficiente para comunicar que el escritorio está vivo. En viewports menores se conservará el clamping actual.

La versión de geometría persistida se incrementará para que el nuevo layout no quede oculto por posiciones antiguas guardadas en el navegador. `Restablecer escritorio` volverá siempre a la nueva composición.

## Crystal icon family

Un único componente `AppIcon` renderizará SVG propios para las diez aplicaciones y Mission Control. Cada icono usará:

- una base squircle con gradiente específico;
- profundidad mediante reflejo, borde interior y sombra;
- un glifo geométrico distintivo, no un icono de librería colocado encima;
- identificadores SVG únicos para evitar colisiones al mostrar varios iconos.

El mismo componente se utilizará en Dock y en el inicio móvil para que ambos parezcan el mismo sistema.

## Motion language

- Ventanas: entrada con escala, desenfoque y elevación; cambio de foco con profundidad sutil.
- Dock: magnificación localizada, reacción de iconos vecinos y pulso al activar una aplicación.
- Fondo: auroras con desplazamiento lento, casi ambiental.
- Menús: despliegue corto con escala y opacidad desde la barra superior.
- Controles: estados hover y active con respuesta inmediata.

Todo movimiento no esencial se desactiva con `prefers-reduced-motion` o la preferencia interna de movimiento reducido.

## Functional menu bar

### Archivo

- `Buscar en JMDCore…`: abre Spotlight.
- `Restablecer escritorio`: limpia geometría guardada y repone la composición inicial.

### Ventana

- `Minimizar <app>`.
- `Maximizar <app>` o `Restaurar <app>` según el estado.
- `Cerrar <app>`.
- `Mission Control`.

Las acciones de ventana aparecen desactivadas cuando no hay una ventana enfocada.

### Ayuda

- `Visita guiada`: inicia Descubrir JMDCore.
- `Abrir Contacto`: abre y enfoca la aplicación Contacto.

Los menús tendrán roles ARIA, cierre con Escape y fuera de clic, apertura con teclado y devolución del foco al disparador.

## Validation

- Pruebas unitarias de geometría, migración de persistencia, IDs de iconos y comandos de menú.
- Pruebas E2E de menús, ventanas grandes, navegación y accesibilidad.
- Revisión visual local en escritorio y móvil.
