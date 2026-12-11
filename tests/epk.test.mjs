import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');

test('standalone EPK follows the source design and remains printable and offline', () => {
  execFileSync(process.execPath, [resolve(root, 'scripts/build-epk.mjs')], { cwd: root });
  const html = readFileSync(resolve(root, 'public/downloads/blazehenshaw-epk.html'), 'utf8');
  const pages = html.match(/<section class="page(?:\s|\")/g) ?? [];
  const imageSources = [...html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)].map((match) => match[1]);

  assert.equal(pages.length, 5);
  assert.match(html, /class="page cover" aria-label="Front cover"/);
  assert.match(html, /class="page back" aria-label="Back cover and artist summary"/);
  assert.match(html, /-webkit-text-stroke/);
  assert.match(html, /font-family:Sofia/);
  assert.match(html, /@page\{size:210mm 297mm;margin:0\}/);
  assert.match(html, /main\{margin:0;padding:0\}/);
  assert.match(html, /\.page\{position:relative;width:210mm;height:297mm;min-height:297mm/);
  assert.match(html, /\.page,.page-content\{break-inside:avoid;page-break-inside:avoid\}/);
  assert.match(html, /@media print\{html,body\{width:210mm;height:auto;margin:0;padding:0;background:#000\}main\{margin:0;padding:0\}\.page\{width:210mm;height:297mm;min-height:297mm;margin:0;break-before:page;break-after:page;break-inside:avoid;page-break-before:always;page-break-after:always;page-break-inside:avoid/);
  assert.match(html, /\.page:first-child\{break-before:auto;page-break-before:auto\}/);
  assert.match(html, /\.page h1,.page h2,.page h3\{break-after:avoid;page-break-after:avoid\}/);
  assert.match(html, /\.identity-block,.catalogue-item,.video-year,.timeline-item,.award-item,.stat-strip,.career-infographic,.back-stat-row\{break-inside:avoid;page-break-inside:avoid\}/);
  assert.match(html, /break-after:page/);
  assert.match(html, /@media print/);
  assert.equal(imageSources.length, 5);
  assert.ok(imageSources.every((src) => src.startsWith('data:image/jpeg;base64,')));
  assert.match(html, /data:font\/woff2;base64,/);
  assert.doesNotMatch(html, /placeholder-art\.svg|https?:\/\//i);
  assert.match(html, /Biography/);
  assert.match(html, /Music identity/);
  assert.match(html, /Events/);
  assert.match(html, /Awards/);
  assert.match(html, /Brand positioning/);
  assert.match(html, /Knocking/);
  assert.match(html, /From Calabar, Cross River State, Nigeria/);
  assert.match(html, /Based in Lagos State, Nigeria/);
  assert.match(html, /Origin/);
  assert.match(html, /Base/);
  assert.doesNotMatch(html, /\b(?:undefined|null)\b/);
  assert.doesNotMatch(html, /Professional contacts|Official destinations|Drive media audit/);
});
