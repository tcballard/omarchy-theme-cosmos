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

test('Cosmos ships six lossless 8192 × 4608 backgrounds in cycling order', async () => {
  const entries = await readdir(backgrounds, { withFileTypes: true });
  assert.deepEqual(entries.map(entry => entry.name).sort(), expected);
  for (const entry of entries) {
    assert.ok(entry.isFile(), entry.name);
    const file = await open(new URL(entry.name, backgrounds));
    try {
      const header = Buffer.alloc(25);
      const { bytesRead } = await file.read(header, 0, header.length, 0);
      assert.equal(bytesRead, header.length, entry.name);
      assert.equal(header.toString('ascii', 0, 4), 'RIFF', entry.name);
      assert.equal(header.toString('ascii', 8, 16), 'WEBPVP8L', entry.name);
      assert.equal(header[20], 0x2f, entry.name);
      const dimensions = header.readUInt32LE(21);
      assert.equal((dimensions & 0x3fff) + 1, 8192, entry.name);
      assert.equal(((dimensions >>> 14) & 0x3fff) + 1, 4608, entry.name);
      const { size } = await file.stat();
      assert.equal(header.readUInt32LE(4) + 8, size, entry.name);
    } finally {
      await file.close();
    }
  }
});
