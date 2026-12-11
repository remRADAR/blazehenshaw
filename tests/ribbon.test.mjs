import test from 'node:test';
import assert from 'node:assert/strict';
import { RIBBON_CARDS, computeGridSlot, gridDimensions, sampleRibbonPoint } from '../src/lib/ribbonMath.js';
import { existsSync } from 'node:fs';

test('the 3D ribbon preserves eight accessible portfolio cards with local approved-safe assets', () => {
  assert.equal(RIBBON_CARDS.length, 8);
  assert.equal(new Set(RIBBON_CARDS.map((card) => card.src)).size, 8);
  assert.ok(RIBBON_CARDS.slice(0, 7).every((card) => card.src.startsWith('/media/drive/')));
  assert.equal(RIBBON_CARDS[7].src, '/media/drive/blazehenshaw-front.webp');
  for (const card of RIBBON_CARDS) {
    assert.ok(card.to.startsWith('/'));
    assert.equal(existsSync(`public${card.src}`), true);
    assert.notEqual(card.src, '/media/placeholder-art.svg');
  }
});

test('ribbon geometry and responsive grid remain bounded', () => {
  const near = sampleRibbonPoint(0.5);
  const far = sampleRibbonPoint(1);
  assert.ok(near.z < 0 && far.z < near.z);
  for (const aspect of [0.45, 0.9, 1.77, 2.4]) {
    const dims = gridDimensions(aspect);
    assert.ok(dims.cols * dims.rows >= 6);
    for (let i = 0; i < dims.cols * dims.rows; i++) {
      const slot = computeGridSlot(i, aspect);
      assert.ok(slot.leftPct >= 0 && slot.topPct >= 0);
      assert.ok(slot.leftPct + slot.widthPct <= 100.001);
      assert.ok(slot.topPct + slot.heightPct <= 100.001);
    }
  }
});
