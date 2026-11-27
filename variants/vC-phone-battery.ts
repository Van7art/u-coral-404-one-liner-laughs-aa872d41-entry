// One-Liner Laughs — Variant C (not chosen).
//
// "My phone's battery lasts longer than my relationships, and at least the
// phone warns me before it dies." (102 characters.)
//
// A clean turn, but the phone-battery angle is crowded: the setup points
// at the punchline too early, so the surprise is weaker than the chosen
// line's. Ranked third.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "My phone's battery lasts longer than my relationships, and at least the phone warns me before it dies.";

const OUTPUT_PATH = "/output/entry.txt";

if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.trim().length === 0 ||
  Buffer.byteLength(ENTRY, "utf8") !== ENTRY.length
) {
  throw new Error(
    `invalid entry ${JSON.stringify(ENTRY)}: must be 1-200 characters of text`,
  );
}

function verifyEntry(expected: string): void {
  const raw = readFileSync(OUTPUT_PATH);
  const text = raw.toString("utf8");
  if (text !== expected) {
    throw new Error(
      `entry mismatch: ${OUTPUT_PATH} holds ${JSON.stringify(text)}, expected ${JSON.stringify(expected)}`,
    );
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
verifyEntry(ENTRY);
process.stdout.write(ENTRY);
