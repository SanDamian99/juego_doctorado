import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Vite configuration for La Tesis Infinita.
 *
 * - base: './' ensures assets are resolved correctly when
 *   deployed to GitHub Pages (subdirectory or root).
 * - build.outDir: 'dist' — output directory for `npm run build`.
 */
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
