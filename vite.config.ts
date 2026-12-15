import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base, so the built site works from a GitHub Pages subpath
// (username.github.io/repo-name) as well as from a root domain.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 2048,
  },
});
