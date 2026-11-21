# CV técnico de una página — diseño

## Intención

Cerrar la aplicación CV con un documento real, profesional y descargable que presente a José Miguel Díaz desde sus proyectos, capacidades técnicas y formación. El CV no debe compensar la ausencia de experiencia laboral con relleno ni hacer visibles periodos académicos que el usuario ha decidido mantener fuera.

## Decisiones confirmadas

- Una sola página.
- Español.
- Fotografía del perfil, pequeña y discreta.
- Encabezado: `Desarrollo de software · IA aplicada · Automatización`.
- Ubicación: `Tenerife, Islas Canarias`.
- Sin experiencia laboral, idiomas, teléfono ni fechas de inicio o duración del grado.
- Formación: `Grado en Ingeniería Informática · Universidad de La Laguna · Fase final`.
- Los cuatro proyectos son el núcleo; SpoofScope y HookShield reciben mayor jerarquía.
- La única credencial real de Google Skills se incluye con enlace verificable.
- Contacto público limitado a correo, GitHub y LinkedIn.

## Experiencia web

La ventana CV se convierte en un visor editorial de documento, no en otra página de portfolio. Una barra compacta muestra el estado `1 página · PDF verificado` y ofrece abrir o descargar el archivo. Debajo aparece una previsualización A4 que comparte jerarquía y contenido con el PDF: cabecera personal, perfil, proyectos, tecnología, formación y credencial.

En pantallas estrechas la previsualización pierde la rigidez del papel y pasa a una sola columna legible, sin escalado microscópico ni desplazamiento horizontal.

## Documento PDF

El PDF será A4 de una página, con enlaces activos y un diseño técnico-editorial limpio. La columna principal presenta proyectos y la columna secundaria agrupa tecnologías, formación y credencial. No utilizará barras de nivel, porcentajes, cronologías académicas ni afirmaciones no verificadas.

Los datos específicos del CV vivirán en un JSON compartido por la interfaz React y el generador de PDF para evitar divergencias de texto.

## Enfoques considerados

1. PDF independiente: sencillo, pero la vista web volvería a ser un mero botón de descarga.
2. CV de dos páginas: ofrece más detalle, pero diluye el foco y añade espacio que invita al relleno.
3. Vista web y PDF de una página desde contenido compartido: elegido porque mantiene coherencia, ofrece una experiencia completa y fuerza una selección profesional del contenido.

## Límites

- No inventar experiencia, resultados, clientes, niveles de idiomas ni dominio técnico.
- No añadir dependencias al proyecto web.
- No desplegar ni modificar la web pública.
- No presentar fechas académicas más allá del estado actual `Fase final`.
