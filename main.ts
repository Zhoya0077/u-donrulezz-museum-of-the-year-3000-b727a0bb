// Museum of the Year 3000 — u-donrulezz-museum-of-the-year-3000-b727a0bb
// Writes one museum label (one line, English, 1-200 chars) to /output/entry.txt.
// No network, no randomness: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The label a museum in the year 3000 puts next to a CAPTCHA grid from 2024.
// Premise: humans proved their humanity to machines every day.
// Twist one: the machines kept the scores. Twist two (reframing close):
// the visitor is now the one being tested.
const ENTRY =
  "Select all traffic lights, 2024. Humans proved daily to machines that they were not machines. The machines kept the scores; admission now requires passing one.";

function gate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`gate failed: entry is ${text.length} chars, must be 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("gate failed: entry has leading or trailing whitespace");
  }
  if (/\r|\n/.test(text)) {
    throw new Error("gate failed: entry must be exactly one line");
  }
  // Round-trip through UTF-8: the file must be valid UTF-8 text.
  const roundTrip = Buffer.from(text, "utf8").toString("utf8");
  if (roundTrip !== text) {
    throw new Error("gate failed: entry is not clean UTF-8");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
gate(ENTRY);
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
console.log(`gate ok: ${ENTRY.length} chars, single line, UTF-8`);
