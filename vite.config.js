import { defineConfig } from 'vite';

export default defineConfig({
  // Set BASE_PATH (e.g. /NabuCAD-web/) when deploying under a sub-path such as GitHub Pages.
  base: process.env.BASE_PATH || '/',
  // The NabuCAD core is an Emscripten module with its .wasm beside it; keep the package out of the pre-bundler.
  optimizeDeps: { exclude: ['temencad'] },
  worker: { format: 'es' },
});
