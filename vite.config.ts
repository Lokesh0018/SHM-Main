import { defineConfig, type Plugin } from 'vite'
import fs from 'node:fs'
import path from 'node:path'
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

const SITE_URL = 'https://shmtechnologies.com';

const escapeAttr = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Fixed-route titles and descriptions, read from ROUTE_META in usePageMeta.ts. */
function readRouteMeta(): { route: string; title: string; description: string }[] {
  const src = fs.readFileSync(path.resolve(__dirname, 'src/hooks/usePageMeta.ts'), 'utf8');
  const out: { route: string; title: string; description: string }[] = [];
  const re = /'(\/[^']*)':\s*\{\s*title:\s*'([^']+)',\s*description:\s*'([^']+)'/g;
  for (let m = re.exec(src); m; m = re.exec(src)) out.push({ route: m[1], title: m[2], description: m[3] });
  return out;
}

/** Product slug/name/tagline, read from the data file (it imports media, so it can't be imported here). */
function readProducts(): { slug: string; name: string; tagline: string }[] {
  const src = fs.readFileSync(path.resolve(__dirname, 'src/data/productsData.ts'), 'utf8');
  const out: { slug: string; name: string; tagline: string }[] = [];
  const re = /slug: '([^']+)',[\s\S]*?name: '([^']+)',\s*tagline: '([^']+)'/g;
  for (let m = re.exec(src); m; m = re.exec(src)) out.push({ slug: m[1], name: m[2], tagline: m[3] });
  // Custom solutions (src/data/solutions.ts) are product pages too
  const sol = fs.readFileSync(path.resolve(__dirname, 'src/data/solutions.ts'), 'utf8');
  const solRe = /id: '([^']+)', group: '[^']+',\s*name: '([^']+)',\s*summary: '([^']+)'/g;
  for (let m = solRe.exec(sol); m; m = solRe.exec(sol)) out.push({ slug: m[1], name: m[2], tagline: m[3] });
  return out;
}

/**
 * The site is a client-rendered SPA, so every URL used to return the homepage's title and description
 * until JavaScript ran. This writes a copy of index.html per route into dist/_pages/ with that page's
 * own title, description, social tags and canonical URL; .htaccess serves it for the clean URL.
 */
function routeHtml(): Plugin {
  let outDir = 'dist';
  return {
    name: 'route-html',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    writeBundle() {
      const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
      const productSeo: Record<string, { title: string; description: string }> = JSON.parse(
        fs.readFileSync(path.resolve(__dirname, 'src/data/productSeo.json'), 'utf8')
      );
      const routeMeta = readRouteMeta();
      const pages: { route: string; title: string; description: string; product?: string; canonical?: string }[] = [
        ...routeMeta,
        // Old alias URLs still work; their canonical points at the main page so Google keeps one copy
        ...routeMeta
          .filter((p) => p.route === '/clients' || p.route === '/gallery')
          .map((p) => ({ ...p, route: `/our-${p.route.slice(1)}`, canonical: p.route })),
        ...readProducts().map((p) => ({
          route: `/products/${p.slug}`,
          title: productSeo[p.slug]?.title ?? `${p.name} | SHM Technologies`,
          description: productSeo[p.slug]?.description ?? p.tagline,
          product: p.name,
        })),
      ];
      for (const page of pages) {
        const url = `${SITE_URL}${page.canonical ?? page.route}`;
        const title = escapeAttr(page.title);
        const desc = escapeAttr(page.description);
        let html = template
          .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
          .replace(/(<meta name="description" content=")[^"]*"/, `$1${desc}"`)
          .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${title}"`)
          .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${desc}"`)
          .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
          .replace(/(<meta name="twitter:title" content=")[^"]*"/, `$1${title}"`)
          .replace(/(<meta name="twitter:description" content=")[^"]*"/, `$1${desc}"`)
          .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url === SITE_URL + '/' ? SITE_URL + '/' : url}" />`);
        if (page.product) {
          const app = {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: page.product,
            description: page.description,
            url,
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web, Android, iOS',
            provider: { '@id': `${SITE_URL}/#business` },
          };
          html = html.replace('</head>', `    <script type="application/ld+json">${JSON.stringify(app)}</script>\n  </head>`);
        }
        if (page.route === '/') {
          fs.writeFileSync(path.join(outDir, 'index.html'), html);
          continue;
        }
        const file = path.join(outDir, '_pages', `${page.route.slice(1)}.html`);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, html);
      }

      // 404 page for URLs that don't exist (.htaccess ErrorDocument): same app, told not to be indexed
      const notFound = template
        .replace(/<title>[^<]*<\/title>/, '<title>Page not found | SHM Technologies</title>')
        .replace(/<link rel="canonical" href="[^"]*"\s*\/?>\s*/, '')
        .replace('</head>', '    <meta name="robots" content="noindex" />\n  </head>');
      fs.writeFileSync(path.join(outDir, '404.html'), notFound);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), preloadLatinFonts(), routeHtml()],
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
