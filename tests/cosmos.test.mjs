import { test } from 'node:test';
import assert from 'node:assert/strict';
import { open, readdir } from 'node:fs/promises';

const backgrounds = new URL('../backgrounds/', import.meta.url);
const expected = [
  '01-carina-nebula-complex.webp',
  '02-orion-nebula.webp',
  '03-milky-way-core.webp',
  '04-large-magellanic-cloud-core.webp',
  '05-fornax-a.webp',
  '06-abell-3128-galaxy-cluster.webp',
];

test('Cosmos ships six 3840 × 2160 lossy WebP backgrounds in cycling order', async () => {
  const entries = await readdir(backgrounds, { withFileTypes: true });
  assert.deepEqual(entries.map(entry => entry.name).sort(), expected);
  for (const entry of entries) {
    assert.ok(entry.isFile(), entry.name);
    const file = await open(new URL(entry.name, backgrounds));
    try {
      const header = Buffer.alloc(30);
      const { bytesRead } = await file.read(header, 0, header.length, 0);
      assert.equal(bytesRead, header.length, entry.name);
      assert.equal(header.toString('ascii', 0, 4), 'RIFF', entry.name);
      assert.equal(header.toString('ascii', 8, 16), 'WEBPVP8 ', entry.name);
      // A VP8 key frame stores its signature and 14-bit dimensions after the frame tag.
      assert.equal(header.readUIntBE(23, 3), 0x9d012a, entry.name);
      assert.equal(header.readUInt16LE(26) & 0x3fff, 3840, entry.name);
      assert.equal(header.readUInt16LE(28) & 0x3fff, 2160, entry.name);
      const { size } = await file.stat();
      assert.equal(header.readUInt32LE(4) + 8, size, entry.name);
    } finally {
      await file.close();
    }
  }
});
