import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');

test('ZIP intake preserves folder mapping and leaves every file pending and unimported', () => {
  const temp = mkdtempSync(join(tmpdir(), 'blaze-assets-'));
  try {
    const input = join(temp, 'input');
    mkdirSync(join(input, 'original', 'folder'), { recursive: true });
    const image = Buffer.alloc(24);
    Buffer.from([0x89, 0x50, 0x4e, 0x47]).copy(image, 0);
    image.writeUInt32BE(23, 16);
    image.writeUInt32BE(17, 20);
    writeFileSync(join(input, 'original', 'folder', 'photo.png'), image);
    writeFileSync(join(input, 'notes.txt'), 'source notes');
    const archive = join(temp, 'assets.zip');
    execFileSync('zip', ['-qr', archive, '.'], { cwd: input });
    const output = join(temp, 'manifest.json');
    execFileSync(process.execPath, [join(root, 'scripts/prepare-asset-intake.mjs'), archive, output], { cwd: root });
    const report = JSON.parse(readFileSync(output, 'utf8'));
    const photo = report.files.find((file) => file.originalPath === 'original/folder/photo.png');
    assert.equal(photo.originalFolder, 'original/folder');
    assert.equal(photo.width, 23);
    assert.equal(photo.height, 17);
    assert.match(photo.checksum, /^[a-f0-9]{64}$/);
    assert.equal(report.summary.fileCount, 2);
    assert.equal(report.summary.imageCount, 1);
    assert.equal(report.summary.approvedCount, 0);
    assert.equal(report.summary.importedCount, 0);
    assert.ok(report.files.every((file) => file.approvalStatus === 'pending-review' && file.importStatus === 'not-imported'));
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});
