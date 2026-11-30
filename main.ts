// One Word Monday — u-aldy998-one-word-monday-5ee29a92
//
// The entry is a single word: "Reentry".
// Monday as atmospheric re-entry: after the weekend's weightless drift,
// you plunge back into the week — heat, friction, no way back up.
// It lands the feeling at once, it is not the first obvious Monday word,
// and it carries wit (a spacecraft metaphor) without needing any explanation.
//
// The program writes exactly that one word to entry.txt and nothing else.
// Stdlib only, no network, deterministic: two runs are byte-identical.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The word. 7 characters — inside the gate of 1 to 16 characters.
const WORD = "Reentry";

// The grader runs the program with the output directory in
// MAKEFUN_OUTPUT_DIR; the rules name /output/entry.txt as the target.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

function validate(word: string): void {
  // Gate: UTF-8 text of 1 to 16 characters, not only white space.
  const chars = [...word];
  if (chars.length < 1 || chars.length > 16) {
    throw new Error(`entry must be 1-16 characters, got ${chars.length}`);
  }
  if (word.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  // The brief demands exactly one word: no spaces, no line breaks.
  if (/\s/.test(word)) {
    throw new Error("entry must be exactly one word");
  }
}

validate(WORD);
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, WORD, "utf8");
// Read the file back and gate on what was actually written, so a
// truncated or altered write fails loudly instead of shipping.
const written = readFileSync(outPath, "utf8");
if (written !== WORD) {
  throw new Error(`read-back mismatch: wrote ${JSON.stringify(WORD)}, read ${JSON.stringify(written)}`);
}
validate(written);
console.log(`wrote ${outPath}: ${WORD}`);
