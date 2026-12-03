import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Preloads the two Latin font files (Inter + Space Grotesk) so text renders in the final font
 * sooner. File names are content-hashed, so the tags are generated from the build output.
 */
function preloadLatinFonts(): Plugin {
  return {
    name: 'preload-latin-fonts',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.bundle) return html;
        const fonts = Object.keys(ctx.bundle).filter((file) =>
          /(inter|space-grotesk)-latin-wght-normal-[^/]+\.woff2$/.test(file)
        );
        return {
          html,
          tags: fonts.map((file) => ({
            tag: 'link',
            attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${file}`, crossorigin: '' },
            injectTo: 'head' as const,
          })),
        };
      },
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), preloadLatinFonts()],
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
          // framer-motion is not force-chunked: its feature bundle is loaded lazily via <LazyMotion>.
          // Form libraries (react-hook-form, zod) are not force-chunked either: they're only used by the
          // lazy Contact section, so the bundler keeps them there. (Forced vendor chunks tend to become
          // the home of shared helpers and then get preloaded on every page.)
          // Everything else: let the bundler place it next to the code that actually uses it.
          return undefined;
        }
      }
    }
  }
})
