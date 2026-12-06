// makefun-last-100 — "What You'd Do With Your Last $100"
// One-line entry: the last $100 buys formula + diapers for the baby.
// Deterministic: no clock, no randomness, no network, no input files.
// Writes exactly the entry text (no trailing newline) to entry.txt
// under /output, or under $OUTPUT_DIR when set (local verification).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'd spend my last $100 on three cans of Enfamil at $29.99 and the last $10 on diapers, because my baby wakes at 2 a.m. and cries until the bottle is warm, and tomorrow I'll need another $100 to do it all over again.";

// Gate self-check: the sealed scorer requires 1–280 characters.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-280 gate`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
