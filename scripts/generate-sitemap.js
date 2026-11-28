/**
 * Build-Time Canonical Sitemap Generator for 77 Reviews
 * Generates sitemap.xml, sitemap_index.xml, sitemap.txt, and urllist.txt
 * from the single source of truth (CANONICAL_ROUTES + SITE_URL).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CANONICAL_ROUTES, getCanonicalUrl } from './routes-config.js';
import { SITE_URL } from './site-config.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.resolve(__dirname, '../public');
const DIST_DIR = path.resolve(__dirname, '../dist');

const CURRENT_LASTMOD = '2026-11-28';

const SECONDARY_LEGAL_PATHS = new Set(['/corrections', '/contact', '/privacy', '/terms']);

function getSitemapMetadata(route) {
  switch (route.type) {
    case 'home':
      return { changefreq: 'daily', priority: '1.0' };
    case 'review':
      return { changefreq: 'weekly', priority: '0.9' };
    case 'article':
      return { changefreq: 'monthly', priority: '0.8' };
    case 'category':
    case 'tool':
      return { changefreq: 'weekly', priority: '0.7' };
    case 'legal':
      return SECONDARY_LEGAL_PATHS.has(route.path)
        ? { changefreq: 'monthly', priority: '0.5' }
        : { changefreq: 'monthly', priority: '0.6' };
    default:
      return { changefreq: 'monthly', priority: '0.5' };
  }
}

export function generateSitemaps() {
  // Deduplicate routes just in case while preserving canonical order
  const seen = new Set();
  const validRoutes = CANONICAL_ROUTES.filter(route => {
    const loc = getCanonicalUrl(route.path);
    if (seen.has(loc)) return false;
    seen.add(loc);
    return true;
  });

  console.log(`🗺️  Generating canonical sitemaps for ${validRoutes.length} routes (${SITE_URL})...`);

  const urlNodes = validRoutes
    .map(route => {
      const loc = getCanonicalUrl(route.path);
      const { changefreq, priority } = getSitemapMetadata(route);
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${CURRENT_LASTMOD}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
    })
    .join('\n');

  const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes}
</urlset>
`;

  const sitemapIndexContent = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_URL}/sitemap.xml</loc>
    <lastmod>${CURRENT_LASTMOD}</lastmod>
  </sitemap>
</sitemapindex>
`;

  const txtContent = validRoutes.map(r => getCanonicalUrl(r.path)).join('\n') + '\n';

  const dirs = [PUBLIC_DIR];
  if (fs.existsSync(DIST_DIR)) {
    dirs.push(DIST_DIR);
  }

  for (const dir of dirs) {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    fs.writeFileSync(path.join(dir, 'sitemap.xml'), xmlContent, 'utf8');
    fs.writeFileSync(path.join(dir, 'sitemap_index.xml'), sitemapIndexContent, 'utf8');
    fs.writeFileSync(path.join(dir, 'sitemap.txt'), txtContent, 'utf8');
    fs.writeFileSync(path.join(dir, 'urllist.txt'), txtContent, 'utf8');
  }

  console.log(`  ✓ Written sitemap.xml (${validRoutes.length} URLs, lastmod ${CURRENT_LASTMOD})`);
  console.log(`  ✓ Written sitemap_index.xml, sitemap.txt, and urllist.txt`);
}

if (process.argv[1] === __filename) {
  generateSitemaps();
}
