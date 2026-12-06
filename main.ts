// World news in one image, 6 December 2026.
// make.fun competition: news-image-20261206.
// This program copies the bundled newspaper-style infographic
// (five stories: five tankers ablaze in Hormuz, 8 hostages
// killed at the Reko Diq mine in Pakistan, Fort Hood shooter
// executed, Houthis threaten Riyadh towers, AI finds flaws
// in encryption) to the grader output directory as entry.png.
// Node 22, standard library only, no network at run time.

import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const source = path.join(here, "image.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = path.join(outDir, "entry.png");

const bytes = fs.readFileSync(source);
if (bytes.length === 0) {
  throw new Error("bundled image.png is empty, nothing to write");
}
// PNG files start with a fixed 8-byte signature; refuse anything else
// so a corrupt or swapped bundle fails loudly instead of grading junk.
const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (bytes.length < 8 || !bytes.subarray(0, 8).equals(pngSignature)) {
  throw new Error("bundled image.png is not a PNG file");
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(target, bytes);
fs.chmodSync(target, 0o644);

// Confirm the copy landed whole: the grader reads entry.png, so a
// short write must fail here rather than silently score a broken file.
const written = fs.statSync(target).size;
if (written !== bytes.length) {
  throw new Error(`entry.png is ${written} bytes, expected ${bytes.length}`);
}

console.log(`Wrote ${target} (${bytes.length} bytes)`);
