# Añadir una credencial a Academy

Academy obtiene todas sus tarjetas del catálogo tipado `src/content/credentials.ts`. No es necesario modificar el carrusel ni sus animaciones.

## 1. Añadir la insignia

Guarda una imagen PNG, JPG, WebP o SVG en `src/assets/credentials/`.

- Usa una imagen oficial y nítida del emisor.
- Recórtala sin márgenes innecesarios.
- Emplea un nombre en minúsculas y con guiones, por ejemplo `cisco-networking-basics.png`.
- No incluyas una credencial hasta disponer de una URL pública de verificación.

## 2. Añadir el registro

Importa la imagen al comienzo de `src/content/credentials.ts` y agrega un objeto a `academyCredentials`:

```ts
import nuevaInsignia from '../assets/credentials/nueva-insignia.png';

{
  id: 'emisor-curso',
  title: 'Nombre oficial del curso',
  issuer: 'Nombre del emisor',
  area: 'Área de conocimiento',
  status: 'Verificada',
  description: 'Resumen breve y concreto de los conocimientos acreditados.',
  completedAt: '28 nov 2026',
  image: nuevaInsignia,
  imageAlt: 'Distintivo del curso Nombre oficial del curso emitido por Emisor',
  verificationUrl: 'https://url-publica-de-verificacion.example',
},
```

El orden del catálogo es el orden inicial del carrusel. Para comprobar el resultado:

```sh
npm test -- src/content/credentials.test.ts
npm run dev
```

La prueba evita identificadores duplicados, enlaces sin HTTPS, imágenes no compatibles y registros incompletos.
