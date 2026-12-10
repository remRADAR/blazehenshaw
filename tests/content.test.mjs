import test from 'node:test';
import assert from 'node:assert/strict';
import { artist, career, openQuestions } from '../src/content/artist.js';
import { soloReleases, collaborations } from '../src/content/releases.js';
import { press } from '../src/content/press.js';
import { photography, videos } from '../src/content/media.js';
import { sources } from '../src/content/sources.js';

test('artist identity is BLAZEHENSHAW and contains no copied reference facts', () => {
  assert.equal(artist.displayName, 'BLAZEHENSHAW');
  const serialized = JSON.stringify({ artist, career, soloReleases, collaborations, press, photography, videos, sources });
  for (const forbidden of ['Chudy', 'chudy', 'Maputo', 'Unshakable', 'Piedade', 'Mozambique']) assert.equal(serialized.includes(forbidden), false);
});

test('unapproved content collections are empty rather than fabricated', () => {
  assert.deepEqual(soloReleases, []);
  assert.deepEqual(collaborations, []);
  assert.deepEqual(press, []);
  assert.deepEqual(photography, []);
  assert.deepEqual(videos, []);
});

test('open questions identify the blocked content and asset gates', () => {
  assert.ok(openQuestions.some((q) => q.id === 'assets'));
  assert.ok(openQuestions.some((q) => q.id === 'catalogue'));
});
