// One Sentence, One Unpopular Truth
// Writes a single brutally honest sentence to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22, stdlib only.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Nobody is thinking about you as much as you fear \u2014 they\u2019re all too busy worrying that you\u2019re thinking about them.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // Guard: the gate requires 1-200 UTF-8 characters, non-blank, single line.
  const length = [...SENTENCE].length;
  if (length < 1 || length > 200) {
    throw new Error(`sentence must be 1-200 characters, got ${length}`);
  }
  if (SENTENCE.trim().length === 0) {
    throw new Error("sentence must not be blank");
  }
  if (SENTENCE.includes("\n") || SENTENCE.includes("\r")) {
    throw new Error("sentence must be a single line");
  }
  // One sentence only: exactly one terminal stop, no control characters.
  if (/[\u0000-\u001f\u007f]/.test(SENTENCE)) {
    throw new Error("sentence must not contain control characters");
  }
  if ((SENTENCE.match(/[.!?]/g) ?? []).length !== 1 || !/[.!?]$/.test(SENTENCE)) {
    throw new Error("sentence must end with exactly one terminal punctuation mark");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, SENTENCE + "\n", { encoding: "utf8" });
  // The gate reads the file as another user; guarantee world-readable 0644
  // regardless of the caller's umask (writeFileSync's mode is umask-masked).
  chmodSync(target, 0o644);
}

main();
