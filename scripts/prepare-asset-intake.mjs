#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname, resolve, sep } from 'node:path';

const zipPath = process.argv[2];
const outputPath = process.argv[3] ?? 'docs/asset-import-candidates.json';
if (!zipPath || !existsSync(zipPath)) {
  console.error('Usage: node scripts/prepare-asset-intake.mjs <drive-export.zip> [output.json]');
  process.exit(2);
}
const absoluteZip = resolve(zipPath);
const zipEntries = execFileSync('unzip', ['-Z1', absoluteZip], { encoding: 'utf8' })
  .split(/\r?\n/).filter(Boolean);
const seenPaths = new Set();
const files = [];
const imageExts = new Set(['.jpg', '.jpeg', '.png', '.gif', '.webp', '.avif', '.tif', '.tiff', '.bmp', '.svg']);

function dimensions(buffer, ext) {
  if (ext === '.png' && buffer.length >= 24 && buffer.toString('ascii', 1, 4) === 'PNG') return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  if (ext === '.gif' && buffer.length >= 10 && buffer.toString('ascii', 0, 3) === 'GIF') return { width: buffer.readUInt16LE(6), height: buffer.readUInt16LE(8) };
  if (ext === '.bmp' && buffer.length >= 26 && buffer.toString('ascii', 0, 2) === 'BM') {
    const width = buffer.readInt32LE(18);
    const height = Math.abs(buffer.readInt32LE(22));
    if (width > 0 && height > 0) return { width, height };
  }
  if ((ext === '.tif' || ext === '.tiff') && buffer.length >= 8) {
    const byteOrder = buffer.toString('ascii', 0, 2);
    const littleEndian = byteOrder === 'II';
    if (littleEndian || byteOrder === 'MM') {
      const read16 = (offset) => littleEndian ? buffer.readUInt16LE(offset) : buffer.readUInt16BE(offset);
      const read32 = (offset) => littleEndian ? buffer.readUInt32LE(offset) : buffer.readUInt32BE(offset);
      try {
        if (read16(2) === 42) {
          const ifd = read32(4);
          const entryCount = read16(ifd);
          let width = null;
          let height = null;
          for (let i = 0; i < entryCount; i++) {
            const entry = ifd + 2 + i * 12;
            const tag = read16(entry);
            if (tag !== 256 && tag !== 257) continue;
            const type = read16(entry + 2);
            const count = read32(entry + 4);
            if ((type !== 3 && type !== 4) || count < 1) continue;
            const valueOffset = count === 1 ? entry + 8 : read32(entry + 8);
            const value = type === 3 ? read16(valueOffset) : read32(valueOffset);
            if (tag === 256) width = value;
            else height = value;
          }
          if (width > 0 && height > 0) return { width, height };
        }
      } catch { /* Truncated or malformed TIFF: leave dimensions unknown. */ }
    }
  }
  if (ext === '.webp' && buffer.length >= 30 && buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP') {
    const kind = buffer.toString('ascii', 12, 16);
    if (kind === 'VP8X') return { width: 1 + buffer.readUIntLE(24, 3), height: 1 + buffer.readUIntLE(27, 3) };
    if (kind === 'VP8 ') return { width: buffer.readUInt16LE(26) & 0x3fff, height: buffer.readUInt16LE(28) & 0x3fff };
    if (kind === 'VP8L' && buffer.length >= 25) return { width: 1 + (((buffer[22] & 0x3f) << 8) | buffer[21]), height: 1 + (((buffer[23] & 0x0f) << 10) | (buffer[22] >> 6) | (buffer[24] << 4)) };
  }
  if (ext === '.jpg' || ext === '.jpeg') {
    let i = 2;
    while (i + 9 < buffer.length) {
      if (buffer[i] !== 0xff) { i++; continue; }
      const marker = buffer[i + 1];
      i += 2;
      if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) continue;
      if (i + 2 > buffer.length) break;
      const size = buffer.readUInt16BE(i);
      if (size < 2 || i + size > buffer.length) break;
      if ([0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf].includes(marker) && size >= 7) return { height: buffer.readUInt16BE(i + 3), width: buffer.readUInt16BE(i + 5) };
      i += size;
    }
  }
  if (ext === '.svg') {
    const text = buffer.toString('utf8', 0, Math.min(buffer.length, 65536));
    const tag = text.match(/<svg\b[^>]*>/i)?.[0] ?? '';
    const w = tag.match(/\bwidth=["']([\d.]+)/i)?.[1];
    const h = tag.match(/\bheight=["']([\d.]+)/i)?.[1];
    if (w && h) return { width: Number(w), height: Number(h) };
    const vb = tag.match(/\bviewBox=["']\s*[-\d.]+[ ,]+[-\d.]+[ ,]+([\d.]+)[ ,]+([\d.]+)/i);
    if (vb) return { width: Number(vb[1]), height: Number(vb[2]) };
  }
  return { width: null, height: null };
}

for (const entry of zipEntries) {
  if (entry.endsWith('/')) continue;
  if (entry.startsWith('/') || entry.split('/').includes('..') || entry.includes('\\')) throw new Error(`Unsafe ZIP path rejected: ${entry}`);
  if (seenPaths.has(entry)) throw new Error(`Duplicate ZIP path rejected: ${entry}`);
  seenPaths.add(entry);
  const data = execFileSync('unzip', ['-p', absoluteZip, entry], { maxBuffer: 256 * 1024 * 1024 });
  const ext = extname(entry).toLowerCase();
  const isImage = imageExts.has(ext);
  const size = data.length;
  let { width, height } = isImage ? dimensions(data, ext) : { width: null, height: null };
  if (isImage && (!width || !height)) {
    try {
      const result = execFileSync('identify', ['-format', '%w %h', '-[0]'], { input: data, encoding: 'utf8', timeout: 30000 }).trim().split(/\s+/).map(Number);
      if (result.length === 2 && result.every(Number.isFinite)) [width, height] = result;
    } catch { /* Optional system utility; dimensions remain explicitly unknown. */ }
  }
  files.push({
    originalFolder: dirname(entry) === '.' ? '' : dirname(entry).split(sep).join('/'),
    originalFilename: basename(entry),
    originalPath: entry,
    fileType: ext ? ext.slice(1) : 'unknown',
    mediaType: isImage ? 'image' : 'other',
    width, height,
    aspectRatio: width && height ? Number((width / height).toFixed(6)) : null,
    fileSizeBytes: size,
    checksum: createHash('sha256').update(data).digest('hex'),
    visualRole: isImage ? 'unclassified' : null,
    portfolioDestination: null,
    epkDestination: null,
    importStatus: 'not-imported',
    approvalStatus: 'pending-review',
    duplicateOf: null,
    notes: isImage && (!width || !height) ? 'Image dimensions require manual/tool-assisted inspection.' : '',
  });
}
const firstByHash = new Map();
for (const file of files) {
  const prior = firstByHash.get(file.checksum);
  if (prior) file.duplicateOf = prior;
  else firstByHash.set(file.checksum, file.originalPath);
}
const result = {
  schemaVersion: 1,
  artistId: 'blazehenshaw',
  sourceArchive: basename(absoluteZip),
  createdAt: new Date().toISOString(),
  policy: 'Inventory only. Files are not copied into public media and no asset is approved by this report. Review content, provenance, duplicate status, destination and approval manually before import.',
  summary: {
    fileCount: files.length,
    imageCount: files.filter((f) => f.mediaType === 'image').length,
    duplicateCount: files.filter((f) => f.duplicateOf).length,
    approvedCount: 0,
    importedCount: 0,
  },
  files,
};
const target = resolve(outputPath);
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, `${JSON.stringify(result, null, 2)}\n`);
console.log(`[asset-intake] inventoried ${files.length} files (${result.summary.imageCount} images); none imported or approved`);
console.log(`[asset-intake] wrote ${target}`);
