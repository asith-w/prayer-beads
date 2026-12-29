import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Replace with your GitHub repository name if it ever changes.
// GitHub Pages project URL: https://<username>.github.io/prayer-beads/
// If using a custom domain or root user/org site (<username>.github.io), use base: '/'.
export default defineConfig({
  base: '/prayer-beads/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        privacy: resolve(__dirname, 'privacy.html'),
        returns: resolve(__dirname, 'returns.html'),
      },
    },
  },
});
