/**
 * Pre-renders every page to static HTML after `vite build`.
 *
 * The site is a React SPA: without this, each page's HTML is an empty <div id="root"></div> and search
 * engines, link previews and AI crawlers only see text if they run the JavaScript. This opens each page
 * in headless Chrome, waits for it to finish rendering, and writes the resulting markup into that page's
 * HTML file (dist/index.html and dist/_pages/**.html). The app then takes over in the browser as usual
 * (see src/main.tsx).
 *
 * Uses the Chrome or Edge already installed on this computer (set CHROME_PATH to use another).
 * If none is found the build still succeeds, just without pre-rendered text.
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const DIST = path.resolve('dist');
const CONCURRENCY = 4;

const browserPath = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((p) => p && fs.existsSync(p));

if (!browserPath) {
  console.warn('[prerender] No Chrome/Edge found (set CHROME_PATH). Skipping pre-rendering.');
  process.exit(0);
}

// Pages to render: the homepage plus every per-route HTML file the build wrote.
const pageFiles = new Map([['/', path.join(DIST, 'index.html')]]);
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) {
      const route = '/' + path.relative(path.join(DIST, '_pages'), full).replace(/\\/g, '/').replace(/\.html$/, '');
      pageFiles.set(route, full);
    }
  }
};
walk(path.join(DIST, '_pages'));

const TYPES = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.mp4': 'video/mp4', '.webm': 'video/webm', '.txt': 'text/plain',
  '.xml': 'application/xml', '.webmanifest': 'application/manifest+json',
};

// Original (not yet pre-rendered) HTML of each page, so the app always boots from a clean template.
const templates = new Map([...pageFiles].map(([route, file]) => [route, fs.readFileSync(file, 'utf8')]));

// A small static server that routes like public/.htaccess does.
const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const route = urlPath.length > 1 ? urlPath.replace(/\/$/, '') : '/';
  if (templates.has(route)) {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    return res.end(templates.get(route));
  }
  const file = path.join(DIST, urlPath);
  if (file.startsWith(DIST) && fs.existsSync(file) && fs.statSync(file).isFile()) {
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] ?? 'application/octet-stream' });
    return fs.createReadStream(file).pipe(res);
  }
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found');
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

const browser = await puppeteer.launch({ executablePath: browserPath, headless: true, args: ['--no-sandbox'] });

async function render(route) {
  const page = await browser.newPage();
  try {
    await page.setViewport({ width: 1366, height: 900 });
    // Skip the once-per-session intro overlay and settle animations straight away
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await page.evaluateOnNewDocument(() => {
      try { sessionStorage.setItem('shm_visited', 'true'); } catch {}
    });
    await page.goto(origin + route, { waitUntil: 'networkidle0', timeout: 60_000 });
    // Scroll through the page so sections that load or animate in on scroll are rendered too
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 100));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForNetworkIdle({ idleTime: 500, timeout: 30_000 }).catch(() => {});
    await new Promise((r) => setTimeout(r, 500));

    const markup = await page.evaluate(() => {
      const root = document.getElementById('root').cloneNode(true);
      // Canvases (3D globe, footer animation) are redrawn by the app; their empty tags add nothing
      root.querySelectorAll('canvas, script, noscript').forEach((n) => n.remove());
      return root.innerHTML;
    });
    const text = await page.evaluate(() => document.getElementById('root').innerText.length);
    if (text < 200) throw new Error(`only ${text} characters of text rendered`);

    const template = templates.get(route);
    if (!template.includes('<div id="root"></div>')) throw new Error('no empty <div id="root"></div> in the HTML');
    const html = template.replace('<div id="root"></div>', () => `<div id="root" data-prerendered>${markup}</div>`);
    fs.writeFileSync(pageFiles.get(route), html);
    return text;
  } finally {
    await page.close();
  }
}

const routes = [...pageFiles.keys()];
const failures = [];
let done = 0;
const worker = async () => {
  while (routes.length) {
    const route = routes.shift();
    try {
      const chars = await render(route);
      done++;
      console.log(`[prerender] ${route} (${chars} chars of text)`);
    } catch (err) {
      failures.push(route);
      console.warn(`[prerender] FAILED ${route}: ${err.message}`);
    }
  }
};
await Promise.all(Array.from({ length: CONCURRENCY }, worker));
await browser.close();
server.close();

console.log(`[prerender] ${done} pages pre-rendered${failures.length ? `, ${failures.length} failed (left as plain SPA pages)` : ''}.`);
