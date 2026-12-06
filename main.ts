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

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(target, bytes);
fs.chmodSync(target, 0o644);

console.log(`Wrote ${target} (${bytes.length} bytes)`);
