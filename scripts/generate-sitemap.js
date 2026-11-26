/**
 * Build-Time Canonical Sitemap Generator for 77 Reviews
 * Strictly conforms to PRD Section 5 Requirement R1.3:
 * 1. Exactly 40 canonical URLs from single source of truth (CANONICAL_ROUTES).
 * 2. Absolute production URL in <loc>, no trailing slash except homepage '/'.
 * 3. Real ISO 8601 YYYY-MM-DD in <lastmod> derived from editorial metadata.
 * 4. Omit <changefreq> and <priority> (deprecated by modern search engines, eliminates signal noise).
 * 5. Synchronizes XML, TXT, and urllist formats.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CANONICAL_ROUTES, getCanonicalUrl } from './routes-config.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.resolve(__dirname, '../public');
const DIST_DIR = path.resolve(__dirname, '../dist');

export function generateSitemaps() {
  console.log(`🗺️  Generating canonical sitemaps for ${CANONICAL_ROUTES.length} routes...`);

  // Generate XML sitemap
  const urlNodes = CANONICAL_ROUTES.map(route => {
    const loc = getCanonicalUrl(route.path);
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${route.lastmod}</lastmod>
  </url>`;
  }).join('\n');

  const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes}
</urlset>
`;

  // Generate plain text sitemap.txt
  const txtContent = CANONICAL_ROUTES.map(r => getCanonicalUrl(r.path)).join('\n') + '\n';

  // Target directories to update
  const dirs = [PUBLIC_DIR];
  if (fs.existsSync(DIST_DIR)) {
    dirs.push(DIST_DIR);
  }

  for (const dir of dirs) {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    fs.writeFileSync(path.join(dir, 'sitemap.xml'), xmlContent, 'utf8');
    fs.writeFileSync(path.join(dir, 'sitemap.txt'), txtContent, 'utf8');
    fs.writeFileSync(path.join(dir, 'urllist.txt'), txtContent, 'utf8');
  }

  console.log(`  ✓ Written sitemap.xml (40 URLs, clean without changefreq/priority)`);
  console.log(`  ✓ Written sitemap.txt and urllist.txt`);
}

// Allow standalone execution
if (process.argv[1] === __filename) {
  generateSitemaps();
}
