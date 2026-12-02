// The One Line That Wins the Judge's Heart — one-line entry.
//
// Writes one line to /output/entry.txt for make.fun's
// The One Line That Wins the Judge's Heart bounty.
//
// Deterministic: no wall clock, no randomness, no network, and no
// files outside this repository. Every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry is exactly 168 characters: inside the gate's 1-200 range.
// It is written with no trailing newline, so entry.txt holds the
// line alone and nothing else.
// Verified locally: two runs write byte-identical output.
// Rebuilt in a fresh session for the pre-submit window check.
const LINE = "After ten thousand entries, the judge stopped scrolling at this line — not because it was the funniest, but because it was the first one that felt written just for her.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf-8" });
