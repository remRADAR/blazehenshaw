import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const fail = (message) => { console.error(`[guardian] FAIL: ${message}`); process.exitCode = 1; };
const manifest = JSON.parse(readFileSync('docs/asset-manifest.json', 'utf8'));
if (!['blocked', 'ready'].includes(manifest.source.accessStatus)) fail('asset manifest has an invalid access status');
if (!existsSync('public/media/placeholder-art.svg')) fail('pending placeholder is missing');
const registeredMedia = new Set([
  'placeholder-art.svg',
  ...manifest.assets.map((asset) => asset.originalFilename),
]);
const mediaFiles = [];
const walk = (dir, prefix = '') => {
  for (const entry of readdirSync(dir)) {
    const absolute = join(dir, entry);
    const relative = `${prefix}${entry}`;
    if (statSync(absolute).isDirectory()) walk(absolute, `${relative}/`);
    else mediaFiles.push({ relative, basename: entry });
  }
};
walk('public/media');
for (const file of mediaFiles) {
  if (file.relative !== 'placeholder-art.svg' && !registeredMedia.has(file.basename)) {
    fail(`unregistered public media file: ${file.relative}`);
  }
}
const epk = 'public/downloads/blazehenshaw-epk.html';
if (!existsSync(epk)) fail('standalone EPK output is missing');
else {
  const html = readFileSync(epk, 'utf8');
  if (!html.startsWith('<!doctype html>')) fail('EPK is not a complete HTML document');
  if (!html.includes('data:image/svg+xml;base64,')) fail('EPK does not embed its image assets');
  if (/<script[^>]+src=|<link[^>]+href=/i.test(html)) fail('EPK has a mandatory external runtime dependency');
}
const source = readFileSync('src/content/artist.js', 'utf8');
for (const forbidden of ['Chudy', 'chudy', 'Maputo', 'Unshakable', 'Piedade', 'Mozambique']) {
  if (source.includes(forbidden)) fail(`reference identity leaked into artist content: ${forbidden}`);
}
if (process.exitCode !== 1) console.log('[guardian] PASS: manifest, media registry, content guard, and offline EPK checks passed');
