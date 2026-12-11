import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const fail = (message) => { console.error(`[guardian] FAIL: ${message}`); process.exitCode = 1; };
const manifest = JSON.parse(readFileSync('docs/asset-manifest.json', 'utf8'));
if (!['blocked', 'ready'].includes(manifest.source.accessStatus)) fail('asset manifest has an invalid access status');
if (!existsSync('public/media/placeholder-art.svg')) fail('pending placeholder is missing');
const manifestPaths = new Set();
const registeredMedia = new Set(['placeholder-art.svg']);
for (const asset of manifest.assets) {
  const key = `${asset.originalFolder}/${asset.originalFilename}`;
  if (manifestPaths.has(key)) fail(`duplicate asset manifest path: ${key}`);
  manifestPaths.add(key);
  if (!['approved', 'source-approved'].includes(asset.approvalStatus)) fail(`registered asset is not explicitly approved: ${key}`);
  if (!/^[a-f0-9]{64}$/.test(asset.checksum ?? '')) fail(`invalid SHA-256 checksum for ${key}`);
  const path = asset.storedPath ?? join('public/media/epk', asset.originalFilename);
  if (!existsSync(path)) fail(`manifest asset file is missing: ${path}`);
  else {
    const data = readFileSync(path);
    const checksum = createHash('sha256').update(data).digest('hex');
    if (checksum !== asset.checksum) fail(`asset checksum mismatch: ${path}`);
    if (data.length !== asset.fileSizeBytes) fail(`asset byte size mismatch: ${path}`);
  }
  if (path.startsWith('public/media/')) registeredMedia.add(path.slice('public/media/'.length));
}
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
  if (!registeredMedia.has(file.relative)) {
    fail(`unregistered public media file: ${file.relative}`);
  }
}
const epk = 'public/downloads/blazehenshaw-epk.html';
if (!existsSync(epk)) fail('standalone EPK output is missing');
else {
  const html = readFileSync(epk, 'utf8');
  if (!html.startsWith('<!doctype html>')) fail('EPK is not a complete HTML document');
  if (!html.includes('data:image/jpeg;base64,')) fail('EPK does not embed its source photographs');
  if (!html.includes('data:font/woff2;base64,')) fail('EPK does not embed its display font');
  if ((html.match(/<section class="page(?:\s|\")/g) ?? []).length !== 5) fail('EPK must contain five pages, including front and back covers');
  if (!html.includes('class="page cover"') || !html.includes('class="page back"')) fail('EPK front or back cover is missing');
  if (/<img[^>]+src=["'](?!data:image\/)/i.test(html)) fail('EPK contains a non-embedded image reference');
  if ((html.match(/class="page-image"/g) ?? []).length !== 5) fail('EPK source photographs are missing from one or more pages');
  if (/<script[^>]+src=|<link[^>]+href=/i.test(html)) fail('EPK has a mandatory external runtime dependency');
}
const sourceFiles = [];
const collectSource = (dir) => {
  for (const entry of readdirSync(dir)) {
    const absolute = join(dir, entry);
    if (statSync(absolute).isDirectory()) collectSource(absolute);
    else if (/\.(?:js|jsx|css|html|svg)$/i.test(entry)) sourceFiles.push(absolute);
  }
};
collectSource('src');
for (const path of sourceFiles) {
  const text = readFileSync(path, 'utf8');
  for (const match of text.matchAll(/["'`]\/media\/([^"'`\s)]+?\.(?:png|jpe?g|svg|webp|gif|avif))/gi)) {
    const mediaPath = join('public/media', match[1]);
    if (!existsSync(mediaPath)) fail(`source media reference does not exist: ${path} -> ${mediaPath}`);
  }
}
const forbiddenNames = ['chudy', 'maputo', 'marrabenta', 'amapiano', 'unshakable', 'piedade', 'mozambique'];
for (const path of ['public/media/placeholder-art.svg', epk]) {
  if (existsSync(path)) sourceFiles.push(path);
}
for (const path of sourceFiles) {
  const text = readFileSync(path, 'utf8').toLowerCase();
  for (const forbidden of forbiddenNames) if (text.includes(forbidden)) fail(`reference identity leaked into ${path}: ${forbidden}`);
}

// Design governance: foundational variables have one canonical owner.
const styleDir = 'src/styles';
const cssFiles = readdirSync(styleDir).filter((name) => name.endsWith('.css')).sort();
const canonicalTokens = [
  '--bg', '--ink', '--ink-raised', '--ink-panel', '--ink-line', '--ink-line-strong',
  '--vante-ink', '--mid', '--line', '--bone', '--bone-dim', '--bone-faint',
  '--gold', '--gold-bright', '--gold-faint', '--font-sans', '--font-display',
  '--font-poster', '--font-mono', '--gutter', '--max', '--section-y', '--header-h',
  '--ease-out', '--ease-in-out', '--ease-spring', '--dur-fast', '--dur', '--dur-slow',
  '--dur-reveal', '--radius', '--shadow-lift',
];
const tokenSources = new Map(canonicalTokens.map((token) => [token, []]));
const cssText = new Map();
for (const file of cssFiles) {
  const path = join(styleDir, file);
  const text = readFileSync(path, 'utf8');
  cssText.set(file, text);
  for (const match of text.matchAll(/:root\s*\{([^}]*)\}/gs)) {
    for (const token of canonicalTokens) {
      if (new RegExp(`(?:^|[;\\s])${token.replaceAll('-', '\\-')}\\s*:`).test(match[1])) {
        tokenSources.get(token).push(file);
      }
    }
  }
}
for (const [token, owners] of tokenSources) {
  if (owners.length !== 1 || owners[0] !== 'tokens.css') {
    fail(`foundational token ${token} must be defined exactly once in tokens.css (found: ${owners.join(', ') || 'none'})`);
  }
}

// Literal colors are permitted only when they are in the reviewed inventory.
// This prevents casual additions and duplicate hardcoded treatments. Removing
// literals is always allowed; adding/changing one requires an explicit review.
const literalAllowlist = JSON.parse(readFileSync('scripts/design-style-allowlist.json', 'utf8'));
const colorPattern = /(?<![\w-])#(?:[0-9a-fA-F]{3,8})\b|rgba?\([^)]*\)/g;
for (const file of cssFiles) {
  const counts = new Map();
  for (const color of cssText.get(file).matchAll(colorPattern)) counts.set(color[0], (counts.get(color[0]) ?? 0) + 1);
  const approved = literalAllowlist.files[join(styleDir, file)] ?? {};
  for (const [color, count] of counts) {
    if (count > (approved[color] ?? 0)) fail(`unapproved hardcoded color in ${join(styleDir, file)}: ${color} occurs ${count} times; approved ${approved[color] ?? 0}`);
  }
}

// Inline JSX styles bypass shared component classes and semantic tokens. Keep
// reviewed legacy occurrences visible and prevent unreviewed growth.
const bypassAllowlist = JSON.parse(readFileSync('scripts/design-style-bypass-allowlist.json', 'utf8'));
for (const path of sourceFiles.filter((file) => /\.(?:js|jsx|ts|tsx)$/i.test(file))) {
  const text = readFileSync(path, 'utf8');
  const count = [...text.matchAll(/\bstyle\s*=/g)].length;
  const approved = bypassAllowlist.files[path] ?? 0;
  if (count > approved) fail(`unreviewed inline-style bypass in ${path}: ${count} occurrences; reviewed ceiling ${approved}`);
}
for (const [path, count] of Object.entries(bypassAllowlist.files)) {
  if (!existsSync(path) && count > 0) fail(`inline-style bypass baseline references missing source: ${path}`);
}

// Any stylesheet defining keyframes must declare reduced-motion handling.
for (const [file, text] of cssText) {
  if (/@keyframes\b/.test(text) && !/@media\s*\(prefers-reduced-motion:\s*reduce\)/.test(text)) {
    fail(`motion stylesheet lacks a reduced-motion rule: ${join(styleDir, file)}`);
  }
}
const responsiveCheck = readFileSync('scripts/responsive-check.mjs', 'utf8');
if (!/width:\s*320/.test(responsiveCheck) || !/horizontal overflow/.test(responsiveCheck)) {
  fail('responsive verification must retain its 320px viewport and horizontal-overflow assertion');
}
const motionCheck = readFileSync('scripts/motion-check.mjs', 'utf8');
if (!/reduced motion/i.test(motionCheck)) fail('motion verification must retain its reduced-motion pass');

if (process.exitCode !== 1) console.log('[guardian] PASS: manifest, media, content, EPK, token ownership, literal and inline-style bypass baselines, motion, and responsive governance checks passed');
