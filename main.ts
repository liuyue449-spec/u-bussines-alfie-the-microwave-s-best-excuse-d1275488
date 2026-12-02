// The Microwave's Best Excuse — make.fun entry.
// Writes the microwave's one-line excuse to <output dir>/entry.txt.
// Output dir: $MAKEFUN_OUTPUT_DIR, else /output (the grader's path).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I kept spinning because I was hoping you'd mistake motion for progress \u2014 the magnetron quit mid-cycle and I've been freelancing as a lazy Susan ever since.";

// The gate only accepts UTF-8 text of 1 to 280 characters, not only
// whitespace — refuse to write anything outside that, so a bad edit
// fails loudly here instead of failing the entry at grading time.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-280 non-blank chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length + 1} chars incl. newline) to ${outDir}`);
