// Last Slice, One Line — make.fun bounty u-adzinsyariif-last-slice-one-line-12be72c5
//
// Writes one line, in the voice of the last slice of pizza left in the box
// that nobody took, to /output/entry.txt (or ./output/entry.txt when run
// locally). The line is a fixed, deterministic string: the wit was authored
// in-session and revised twice (see DRAFTS.md); the program's job is to emit
// it byte-identically every run, guarded so it can never leave the
// 1-140 character, single-line range the gate requires.
//
// Node 22 stdlib only. No network, no randomness, no environment input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "Four people did the maths on who deserved me, then closed the lid and ordered a salad.";

const MAX_CHARS = 140;

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("entry is empty");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} characters, over the ${MAX_CHARS} cap`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim() !== line) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
}

main();
