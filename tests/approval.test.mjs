import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { PLACEHOLDER_ART, coverFor, art } from '../src/lib/artwork.js';

test('asset registry verifies supplied media while leaving unsupplied release covers pending', () => {
  assert.equal(coverFor({ id: 'unknown' }), null);
  assert.equal(PLACEHOLDER_ART, '/media/placeholder-art.svg');
  for (const item of Object.values(art)) assert.equal(existsSync(`public${item.src}`), true);
  const manifest = JSON.parse(readFileSync('docs/asset-manifest.json', 'utf8'));
  assert.equal(manifest.source.accessStatus, 'ready');
  assert.equal(manifest.assets.length, 19);
  assert.equal(manifest.summary.approvedCount, 19);
  assert.equal(manifest.assets.filter((asset) => asset.importStatus === 'extracted-from-supplied-pdf').length, 5);
  assert.equal(manifest.sourceDocuments[0].status, 'accepted-source');
});
