// Cutest Cat Photo Contest entry.
//
// The picture ships in this repository as assets/cat.png: a cream-and-ginger
// kitten caught mid-blep, head tilted, one ear flopped over, chin resting on
// a knitted blanket in warm window light. This program copies those exact
// bytes to the output path the grader reads, so every run is deterministic
// and byte-identical.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "assets", "cat.png");
const target = "/output/entry.png";

// Fail loudly rather than ship a broken picture: the gate wants a whole PNG
// of at most 1 MiB and at most 1024 by 1024 pixels.
const bytes = readFileSync(source);
const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!pngMagic.every((byte, index) => bytes[index] === byte)) {
  throw new Error("assets/cat.png is not a PNG");
}
if (bytes.length > 1024 * 1024) {
  throw new Error(`assets/cat.png is ${bytes.length} bytes, over the 1 MiB gate`);
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`assets/cat.png is ${width}x${height}, over the 1024 gate`);
}

mkdirSync(dirname(target), { recursive: true });
copyFileSync(source, target);
console.log(`wrote ${target} (${width}x${height}, ${bytes.length} bytes)`);
