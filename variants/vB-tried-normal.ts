// One-Liner Laughs — Variant B (not chosen).
//
// "I tried to be normal once; the worst two minutes of my life were the
// ones I spent explaining it afterwards." (107 characters.)
//
// A known joke shape: the judge's fourth criterion rewards a fresh angle,
// and a familiar punchline risks reading as a joke everyone has heard
// before. Ranked second.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I tried to be normal once; the worst two minutes of my life were the ones I spent explaining it afterwards.";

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
