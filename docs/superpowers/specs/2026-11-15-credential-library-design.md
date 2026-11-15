# Biblioteca de credenciales — diseño

## Intención

Convertir Formación en una biblioteca de credenciales visual, profesional y preparada para crecer, manteniendo la estética macOS del portfolio y publicando únicamente formación real y verificable.

## Diseño elegido

- Carrusel Cover Flow con la credencial activa centrada y las vecinas en profundidad.
- Hover magnético: elevación, enderezado, escala y separación de las tarjetas vecinas, sin brillo o sombra que siga al cursor.
- Navegación por clic, flechas, rueda, arrastre y teclado cuando exista más de una credencial.
- Distintivo oficial como elemento principal de la tarjeta y enlace directo a su verificación pública.
- Detalle editorial inferior con descripción y metadatos compactos.
- Con una sola credencial, la composición conserva el escenario visual pero oculta los controles de navegación innecesarios.
- `prefers-reduced-motion` elimina las transiciones no esenciales.

## Contenido real inicial

- Título: Introducción a la IA generativa.
- Emisor: Google Skills.
- Área: IA generativa.
- Fecha: 14 jul 2026.
- Estado: Verificada.
- Descripción: Fundamentos de inteligencia artificial generativa, modelos y aplicaciones prácticas.
- Verificación: perfil público de Google Skills enlazado actualmente desde jmdcore.com.
- Imagen: distintivo oficial publicado por Google Skills, almacenado localmente en el proyecto.

## Enfoques considerados

1. React y CSS nativos dentro de `AcademyApp`: elegido porque encaja con el sistema actual, evita dependencias nuevas y permite controlar accesibilidad y movimiento.
2. Usar una librería externa de carrusel: descartado por añadir peso y limitar el comportamiento Cover Flow específico.
3. Mantener una ficha estática hasta reunir más credenciales: descartado porque obligaría a rediseñar la vista al crecer la colección.

## Límites

- No se publican credenciales de ejemplo.
- No se despliega ni se modifica jmdcore.com en esta tarea.
- No se añade backend, almacenamiento remoto ni panel de administración.

