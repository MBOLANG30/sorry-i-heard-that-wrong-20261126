// Sorry, I Heard That Wrong — make.fun entry.
//
// Writes the winning one-line smart-speaker apology to entry.txt.
// The grader runs this file with Node 22 (type stripping), so the
// code stays plain TypeScript with no build step and no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line, picked by head-to-head judging of 10 candidates
// against the bounty judge's own criteria (humour first, then
// freshness, then how much it sounds like the device itself).
const LINE =
  "Sorry — I heard 'play something chill' and ordered a chinchilla. It arrives Tuesday.";

// The grader mounts its output folder at $MAKEFUN_OUTPUT_DIR
// ("/output" by default); fall back to /output when unset.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Gate: the sealed scorer only accepts UTF-8 text of 1 to 140
// characters, a single line, and not only whitespace.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be blank");
}

// Write only the file itself. Never remove the output folder: the
// grader mounts it, and deleting it fails with EBUSY.
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Read the file back and confirm it holds exactly the gated line,
// so a silent write failure can never pass as a valid entry.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not hold the expected line");
}
