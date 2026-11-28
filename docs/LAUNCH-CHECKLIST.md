# Publicar JMDCore OS

Esta lista cubre los únicos pasos que no pueden dejarse resueltos desde el código. El workflow `.github/workflows/pages.yml` valida la web y solo despliega el artefacto si todas las comprobaciones pasan.

## Antes de integrar

- Ejecutar `npm run verify:release` y exigir que termine sin errores.
- Revisar `public/jmdcore-social-card.png` y confirmar que el contenido profesional sigue vigente.
- Comprobar que correo, GitHub, LinkedIn, repositorios y verificaciones de credenciales siguen siendo públicos.
- Confirmar que no se han añadido credenciales sin evidencia verificable.

## Configuración inicial de GitHub Pages

En `JMDcore/JMDcore.github.io`:

1. Abrir **Settings → Pages**.
2. En **Build and deployment → Source**, seleccionar **GitHub Actions**.
3. En **Custom domain**, conservar `jmdcore.com`.
4. Confirmar que el dominio está verificado en la cuenta de GitHub.
5. Activar **Enforce HTTPS** cuando GitHub lo permita.

El dominio personalizado se controla desde la configuración de Pages. El archivo `CNAME` de la raíz se conserva como referencia y compatibilidad con el estado anterior; los despliegues realizados mediante GitHub Actions no dependen de que aparezca dentro de `dist`.

## Primer despliegue

1. Integrar la rama aprobada en `main` y subirla al repositorio.
2. Abrir **Actions → Validate and deploy JMDCore OS**.
3. Esperar a que `verify` y `deploy` finalicen correctamente.
4. Abrir la URL indicada por el entorno `github-pages`.

También se puede lanzar el mismo workflow manualmente con **Run workflow**. No ejecutar ambos métodos a la vez.

## Comprobación pública

- Abrir `https://jmdcore.com/` en una ventana privada de escritorio y móvil.
- Confirmar que el certificado HTTPS es válido y que no existen recursos mixtos.
- Probar Perfil, Proyectos, Academy, Finder, Terminal y Contacto.
- Abrir una ruta compartible como `https://jmdcore.com/#/projects/spoofscope`.
- Verificar que no hay errores en la consola del navegador.
- Introducir `https://jmdcore.com/` en [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) para refrescar su caché y revisar la tarjeta social antes de publicar el post.

## Vuelta atrás

Si aparece un problema después de publicar:

1. Revertir en `main` el commit o merge que introdujo la versión defectuosa mediante `git revert`.
2. Subir el commit de reversión.
3. El workflow validará y volverá a desplegar el último estado estable.

No reescribir el historial de `main` ni eliminar manualmente el entorno de Pages.
