#!/usr/bin/env node
/**
 * Completes the production build for a static host (GitHub Pages), where src/server.ts never runs.
 *
 *   npm run build:pages     builds for /hajaro/ and then runs this script
 *
 * Adds to dist/hajaro/browser:
 *   sitemap.xml, robots.txt   fetched from the built server, so every host publishes the same files
 *   about.html, …             copy of about/index.html: '/about' (the canonical URL) then answers
 *                             directly, where GitHub Pages would first redirect to '/about/'
 *   login/, dashboard/, …     the empty app shell: these areas render in the browser only
 *   404.html                  the same shell, which GitHub Pages sends with status 404 for any URL
 *                             it does not know; the app then shows the page or "not found"
 */
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const DIST = 'dist/hajaro';
const BROWSER = join(DIST, 'browser');
const SERVER_FILES = ['sitemap.xml', 'robots.txt'];
/** Deeper URLs of these areas ('/admin/bookings') load through 404.html. */
const CLIENT_ONLY_AREAS = ['login', 'dashboard', 'admin'];

async function copyServerFiles() {
  const { reqHandler } = await import(pathToFileURL(join(DIST, 'server/server.mjs')).href);
  const server = createServer(reqHandler);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  try {
    for (const file of SERVER_FILES) {
      const response = await fetch(`http://127.0.0.1:${server.address().port}/${file}`);
      if (!response.ok) throw new Error(`${file}: the built server answered ${response.status}`);
      writeFileSync(join(BROWSER, file), await response.text());
    }
  } finally {
    server.close();
    server.closeAllConnections();
  }
}

/** '/hajaro/about' → about.html next to about/index.html. Returns the number of pages. */
function addDirectPages() {
  const { routes } = JSON.parse(readFileSync(join(DIST, 'prerendered-routes.json'), 'utf8'));
  const base = readFileSync(join(BROWSER, 'index.html'), 'utf8').match(/<base href="([^"]+)"/)[1];
  const pages = Object.keys(routes)
    .map((route) => `${route}/`.replace(base, '').replace(/^\/|\/$/g, ''))
    .filter(Boolean);
  for (const page of pages) {
    copyFileSync(join(BROWSER, page, 'index.html'), join(BROWSER, `${page}.html`));
  }
  return pages.length;
}

function addAppShells() {
  const shell = readFileSync(join(BROWSER, 'index.csr.html'), 'utf8').replace(
    '</title>',
    '</title><meta name="robots" content="noindex">',
  );
  writeFileSync(join(BROWSER, '404.html'), shell);
  for (const area of CLIENT_ONLY_AREAS) {
    mkdirSync(join(BROWSER, area), { recursive: true });
    writeFileSync(join(BROWSER, area, 'index.html'), shell);
    writeFileSync(join(BROWSER, `${area}.html`), shell);
  }
}

await copyServerFiles();
const pages = addDirectPages();
addAppShells();
console.log(`Static export ready in ${BROWSER}: ${pages + 1} pages, ${SERVER_FILES.join(', ')}.`);
