import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/backend': {
        target: 'http://127.0.0.1:5000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  build: {
    // Hashed build output goes to its own folder so the server can cache it forever
    // without also freezing non-hashed files from /public (see public/_app/.htaccess).
    assetsDir: '_app',
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (!id.includes('node_modules')) return undefined;
          const path = id.replace(/\\/g, '/');
          // Match exact package folders. (A plain `includes('react')` also caught `@react-three/*`,
          // which dragged three.js into the always-loaded React chunk on every page.)
          // three.js / @react-three are deliberately NOT given a manual chunk: they're only imported by
          // the lazy-loaded globe, so the bundler keeps them in that lazy chunk. (Forcing a 'vendor-3d'
          // chunk made it host shared helpers, which then got preloaded on every page.)
          if (/\/node_modules\/(react|react-dom|react-router|react-router-dom|scheduler|@remix-run)\//.test(path)) {
            return 'vendor-react';
          }
          if (/\/node_modules\/(framer-motion|motion-dom|motion-utils)\//.test(path)) {
            return 'vendor-animation';
          }
          if (/\/node_modules\/(react-hook-form|@hookform|zod)\//.test(path)) {
            return 'vendor-forms';
          }
          // Everything else: let the bundler place it next to the code that actually uses it.
          return undefined;
        }
      }
    }
  }
})
