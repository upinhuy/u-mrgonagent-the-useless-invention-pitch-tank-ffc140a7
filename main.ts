// The Useless Invention Pitch Tank — entry program.
//
// Writes a single one-line pitch (<= 200 characters) for a completely
// useless everyday invention to the output path given as the first
// argument, or /output/entry.txt by default. Pure Node standard library,
// no network, no secrets, no reading from anywhere else: the pitch is
// a literal string written by this program.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PITCH =
  "Investors, meet the SnoozeMaster 3000: an alarm clock that hits snooze on itself, so you'll never be woken up by your own alarm again. We're raising a million dollars to make mornings optional.";

// The gate requires 1 to 200 characters of non-whitespace text: refuse
// to write anything that would fail it instead of failing silently.
if (PITCH.length < 1 || PITCH.length > 200 || PITCH.trim().length === 0) {
  throw new Error(`Pitch is ${PITCH.length} characters; must be 1-200.`);
}

const outPath = process.argv[2] || "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
// Write exactly the line, no trailing newline, so the file's character
// count is the pitch's character count.
writeFileSync(outPath, PITCH, "utf8");
