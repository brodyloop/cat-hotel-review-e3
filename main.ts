// Cat Hotel Review: One Line, No Mercy — entry 3.
// A tiny program: it carries the single review line chosen for this
// entry and writes it, exactly as-is, to /output/entry.txt so the
// competition's gate can read it. No network, no randomness, no
// reading from anywhere else: the line below is the whole entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The review, written in the cat's voice: one line, one complaint,
// one punch. Chosen for this entry after the quality gate picked it
// over the other two candidates (fresh minibar angle, single joke).
const REVIEW =
  "The minibar had one sad plant and no mice. I drank the water anyway, then billed the human for emotional damages.";

// The competition's gate: 1 to 159 characters of UTF-8 text.
const MIN_LENGTH = 1;
const MAX_LENGTH = 159;

function checkReview(line: string): void {
  if (line.length < MIN_LENGTH || line.length > MAX_LENGTH) {
    throw new Error(
      `review must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("review must not be only whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("review must be a single line");
  }
}

// Write the line, then read the file back and prove the bytes on disk
// are exactly the line we meant to submit — a truncated or recoded
// write must fail loudly here instead of reaching the gate.
function writeEntry(target: string, line: string): void {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line, "utf8");
  const onDisk = readFileSync(target, "utf8");
  if (onDisk !== line) {
    throw new Error(
      `verify failed: file holds ${onDisk.length} characters, expected ${line.length}`,
    );
  }
}

function main(): void {
  const target = process.argv[2] ?? "/output/entry.txt";
  checkReview(REVIEW);
  writeEntry(target, REVIEW);
  console.log(`wrote ${REVIEW.length} characters to ${target}`);
}

main();
