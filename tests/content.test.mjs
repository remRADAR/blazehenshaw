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

test('accepted EPK source populates only source-backed collections', () => {
  assert.ok(soloReleases.some((release) => release.title === 'Sylom'));
  assert.ok(collaborations.some((release) => release.credit === 'ft. Feezy NNG'));
  assert.deepEqual(press, []);
  assert.equal(photography.length, 5);
  assert.equal(videos.length, 12);
  assert.equal(sources[0].id, 'artist-epk-2026');
  assert.ok(career.some((item) => item.title === 'Best Afrobeats Artist of the Year'));
});

test('career timeline entries use fields supported by the artist profile renderer', () => {
  assert.ok(career.length > 0);
  assert.ok(career.every((item) => Number.isInteger(item.year)));
  assert.ok(career.every((item) => typeof item.title === 'string' && item.title.length > 0));
  assert.ok(career.every((item) => ['headline', 'performing', 'award'].includes(item.type)));
  assert.ok(career.every((item) => [item.date, item.location, item.presentedBy].some(Boolean)));
});

test('open questions identify the blocked content and asset gates', () => {
  assert.ok(openQuestions.some((q) => q.id === 'assets'));
  assert.ok(openQuestions.some((q) => q.id === 'catalogue'));
});
