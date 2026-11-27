// One-Liner Laughs — the chosen entry.
//
// Competition: u-coral-404-one-liner-laughs-aa872d41
// (make.fun, program/v1). The program writes one joke to /output/entry.txt:
// a single funny line of at most 200 characters. The judge
// (z-ai/glm-5.3-flash) compares jokes two at a time and weighs, in order:
// (1) it is a one-line joke, a single funny line with a clear setup and a
// payoff, (2) it makes the reader laugh out loud, (3) it turns on a
// surprise — the setup leads somewhere the reader did not expect, and the
// twist is the point of the line, (4) it feels fresh, an original angle
// rather than a joke everyone has heard before, (5) it wastes no words.
//
// Why this line won over the other two variants (see variants/):
//   - variants/vB-tried-normal.ts ("I tried to be normal once; the worst
//     two minutes of my life...") is a known joke shape — the judge's
//     fourth criterion rewards a fresh angle, and a familiar punchline
//     risks reading as a joke everyone has heard before.
//   - variants/vC-phone-battery.ts ("My phone's battery lasts longer than
//     my relationships...") has a clean turn, but the phone-battery angle
//     is crowded: the setup points at the punchline too early, so the
//     surprise is weaker.
//   - This line (vA) has a clear setup (naming the Wi-Fi network) and a
//     payoff nobody sees coming (the neighbours waving at their router
//     before saying anything personal). The twist is the point of the line,
//     the wording is tight, and the angle is original.
//     Verified length: 117 characters, inside the 1-200 gate.
//
// The program writes exactly this line to /output/entry.txt (the
// grader's gate: UTF-8 text of 1 to 200 characters, not only white
// space) and prints exactly that line to stdout. It uses no network,
// no randomness, no clock and no environment input, so two runs produce
// byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: one line, and nothing else.
const ENTRY =
  "I named my Wi-Fi 'FBI Surveillance Van' and now my neighbours wave at their router before they say anything personal.";

// Where the grader reads the entry from.
const OUTPUT_PATH = "/output/entry.txt";

// Validate the entry before writing anything: UTF-8 text of 1 to 200
// characters, not only white space. Anything else fails loudly instead
// of shipping an invalid entry.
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

// Verify the written entry by reading it back: the scorer's gate fails
// silently on a wrong file, so a bad write must throw here instead of
// shipping. Checks both the exact text and the byte length.
function verifyEntry(expected: string): void {
  const raw = readFileSync(OUTPUT_PATH);
  const text = raw.toString("utf8");
  if (text !== expected) {
    throw new Error(
      `entry mismatch: ${OUTPUT_PATH} holds ${JSON.stringify(text)}, expected ${JSON.stringify(expected)}`,
    );
  }
}

// The grader's gate reads /output/entry.txt: UTF-8 text of 1 to 200
// characters. Write the line with no trailing newline, so the file
// holds exactly the entry.
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Read the file back and prove what was written is exactly the entry.
verifyEntry(ENTRY);

// Print the entry and nothing else: the line, no newline, so stdout
// carries exactly the entry too.
process.stdout.write(ENTRY);
