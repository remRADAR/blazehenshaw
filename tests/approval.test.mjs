import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PLACEHOLDER_ART, coverFor, art } from '../src/lib/artwork.js';

test('asset registry keeps unapproved artwork pending while registering accepted EPK media', () => {
  assert.equal(coverFor({ id: 'unknown' }), null);
  assert.equal(PLACEHOLDER_ART, '/media/placeholder-art.svg');
  for (const item of Object.values(art)) assert.equal(item.src, PLACEHOLDER_ART);
  const manifest = JSON.parse(readFileSync('docs/asset-manifest.json', 'utf8'));
  assert.equal(manifest.source.accessStatus, 'blocked');
  assert.equal(manifest.assets.length, 10);
  assert.equal(manifest.summary.approvedCount, 10);
  assert.equal(manifest.assets.filter((asset) => asset.importStatus === 'extracted-from-supplied-pdf').length, 5);
  assert.equal(manifest.sourceDocuments[0].status, 'accepted-source');
});
