// The Houseplant's Complaint, One Line — make.fun entry.
//
// Writes the houseplant's single text message to /output/entry.txt.
// Deterministic: no input, no clock, no network — the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";

// Champion line from a 12-candidate in-session tournament, judged against
// the competition rubric: a deadpan complaint in the plant's own voice, a
// fresh angle (no photosynthesis, no drama queen, no bare "water me"),
// leaves and thirst behind it, one tight line with its strongest word last.
const LINE =
  "You bought me for the aesthetic. The aesthetic is currently a corpse.";

// Self-check against the gate before writing: UTF-8 text, 1-140 characters,
// at most 20 words, a single line. Fail loudly instead of shipping a bad file.
const words = LINE.trim().split(/\s+/).length;
if (LINE.length < 1 || LINE.length > 140 || words > 20 || LINE.includes("\n")) {
  throw new Error(`entry line violates the gate: ${LINE.length} chars, ${words} words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
