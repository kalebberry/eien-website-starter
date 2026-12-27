import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const css = readFileSync('src/styles/vendors/vaelis.css', 'utf8').replace(/\r\n/g, '\n');
assert.equal(createHash('sha1').update(`blob ${Buffer.byteLength(css, 'utf8')}\0`).update(css).digest('hex'), 'b5c6bfd41140ce72a54a0ee2f6a0c5a8b0d74146');
for (const dir of ['abstracts','base','themes','vendors','compositions','components','pages','utilities']) assert.ok(existsSync('src/styles/'+dir+'/index.css'), dir);
assert.ok(!existsSync('src/pages/playground.astro'));
assert.ok(!existsSync('src/styles/compositions/grid.css'));
console.log('Architecture checks passed');
