import test from 'node:test';
import assert from 'node:assert/strict';
import { artist, career, openQuestions } from '../src/content/artist.js';
import { soloReleases, collaborations } from '../src/content/releases.js';
import { press } from '../src/content/press.js';
import { photography, videos } from '../src/content/media.js';
import { sources } from '../src/content/sources.js';
import { currentHighlights } from '../src/content/highlights.js';
import { allReleases, latestRelease, releaseLinksFromDraft, validateReleaseDraft } from '../src/lib/catalog.js';

test('artist identity is BLAZEHENSHAW and contains no copied reference facts', () => {
  assert.equal(artist.displayName, 'BLAZEHENSHAW');
  const serialized = JSON.stringify({ artist, career, soloReleases, collaborations, press, photography, videos, sources });
  for (const forbidden of ['Chudy', 'chudy', 'Maputo', 'Unshakable', 'Piedade', 'Mozambique']) assert.equal(serialized.includes(forbidden), false);
});

test('source-backed catalogue and archive collections contain the checked records', () => {
  assert.equal(soloReleases.length, 10);
  assert.equal(collaborations.length, 4);
  assert.ok(soloReleases.some((release) => release.title === 'SYLOM'));
  assert.ok(collaborations.some((release) => release.credit === 'ft. Feezy NNG'));
  assert.equal(press.length, 1);
  assert.equal(press[0].published, null);
  assert.equal(photography.length, 12);
  assert.equal(videos.length, 21);
  assert.equal(videos[0].videoId, 'J4adTUt3c68');
  assert.ok(photography.some((shot) => shot.src.includes('/media/drive/')));
  assert.equal(sources[0].id, 'artist-epk-2026');
  assert.ok(career.some((item) => item.title === 'Best Afrobeats Artist of the Year'));
});

test('artist profile includes linked destinations and active source-backed highlights', () => {
  assert.equal(artist.originLine, 'Calabar, Cross River State, Nigeria');
  assert.equal(artist.baseLine, 'Lagos State, Nigeria');
  const profileIds = new Set(artist.profileLinks.map((profile) => profile.id));
  for (const id of ['instagram', 'threads', 'tiktok', 'youtube', 'spotify', 'appleMusic', 'shazam', 'audiomack', 'onerpm']) {
    assert.ok(profileIds.has(id), `missing profile: ${id}`);
  }
  assert.equal(currentHighlights.length, 4);
  assert.ok(currentHighlights.every((item) => item.links.length > 0));
  assert.ok(currentHighlights.some((item) => item.title === 'Dreams {Freestyle}'));
});

test('career timeline entries use fields supported by the artist profile renderer', () => {
  assert.ok(career.length > 0);
  assert.ok(career.every((item) => Number.isInteger(item.year)));
  assert.ok(career.every((item) => typeof item.title === 'string' && item.title.length > 0));
  assert.ok(career.every((item) => ['headline', 'performing', 'award'].includes(item.type)));
  assert.ok(career.every((item) => [item.date, item.location, item.presentedBy].some(Boolean)));
});

test('open questions identify unresolved identity, credit, profile, and contact details', () => {
  const openIds = new Set(openQuestions.map((question) => question.id));
  for (const id of ['career-start-conflict', 'release-credit-conflicts', 'profile-ownership', 'contacts']) {
    assert.ok(openIds.has(id), `missing open question: ${id}`);
  }
  assert.equal(openIds.has('origin-conflict'), false);
  assert.equal(openIds.has('assets'), false);
  const timeline = openQuestions.find((question) => question.id === 'career-start-conflict');
  for (const year of ['2019', '2021', '2022']) {
    assert.ok(timeline.detail.includes(year), `career timeline should include ${year}`);
  }
});

test('latest release stays artist-designated while catalogue context includes every release', () => {
  assert.equal(latestRelease().id, 'dreams-freestyle');
  assert.equal(allReleases.length, soloReleases.length + collaborations.length);
});

test('upcoming release drafts accept HTTPS stream links and validate required fields', () => {
  const draft = { title: 'Next', spotifyUrl: 'https://open.spotify.com/album/example', youtubeUrl: 'http://unsafe.test' };
  assert.deepEqual(releaseLinksFromDraft(draft), [{ platform: 'Spotify', url: draft.spotifyUrl }]);
  assert.equal(validateReleaseDraft({}).title, 'Add a release title.');
  assert.equal(validateReleaseDraft({ title: 'Next', preSaveUrl: 'http://unsafe.test' }).preSaveUrl, 'Pre-save links must use HTTPS.');
});
