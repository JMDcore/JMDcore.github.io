import react from '@vitejs/plugin-react';
import { configDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'project-demo-indexes',
      configureServer(server) {
        // Match the static host's directory indexes before Vite falls back to the SPA.
        server.middlewares.use((request, _response, next) => {
          request.url = request.url?.replace(/^\/(shift|edgeos)\/(?=\?|$)/, '/$1/index.html');
          next();
        });
      },
    },
  ],
  test: {
    environment: 'happy-dom',
    setupFiles: ['./src/test/setup.ts'],
    css: true,
    exclude: [...configDefaults.exclude, 'tests/e2e/**'],
  },
});
