import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: {
    // The manifest lets scripts/prerender.mjs link each route's CSS/JS chunks in <head>.
    manifest: !isSsrBuild,
    // Split vendor code so app updates don't invalidate the cached React bundle.
    // (Client build only: the SSR bundle is used once at build time for prerendering.)
    rollupOptions: isSsrBuild
      ? {}
      : {
          output: {
            manualChunks(id) {
              if (id.includes('node_modules')) {
                if (id.includes('lucide-react')) return 'icons';
                if (id.includes('react')) return 'react';
              }
            },
          },
        },
  },
}));
