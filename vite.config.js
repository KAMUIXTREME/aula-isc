import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages del repo aula-isc: https://kamuixtreme.github.io/aula-isc/
  base: '/aula-isc/',
  server: { host: '127.0.0.1', port: 5173 },
  preview: { host: '127.0.0.1', port: 4173 },
  build: { target: 'es2022', sourcemap: false },
});
