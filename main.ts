// The Excuse You Blurt Out After Wiping Production
// One line, spoken the instant the production database is gone.
// Writes the line to /output/entry.txt (the program/v1 gate reads it)
// and prints exactly that one line to stdout. Deterministic: no input,
// no randomness, no clock — the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: a developer's first-second blurt after wiping prod.
// 72 characters, one line, no trailing spaces.
const excuse =
  "Wait \u2014 that was prod? I thought the red banner meant it was the fun one.";

// The grader's gate reads this file: UTF-8, 1-140 chars, not blank.
// Fail loudly instead of shipping a line the gate would refuse.
if (excuse.length === 0 || excuse.length > 140 || excuse.trim().length === 0) {
  throw new Error(`excuse must be 1-140 characters, got ${excuse.length}`);
}
if (excuse.includes("\n") || excuse.includes("\r")) {
  throw new Error("excuse must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");

// Exactly one line on stdout, so a local run shows the entry as-is.
console.log(excuse);
