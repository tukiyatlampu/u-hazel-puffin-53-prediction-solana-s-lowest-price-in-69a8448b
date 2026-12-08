// Prediction: Solana's Lowest Price in 24 Hours — program/v1 entrypoint.
// Holds the prediction as a const, validates it (one line, 1-180
// characters, bold price first, retracement math present) and writes
// it to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output), then prints it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Grounded 2026-12-09 ~06:01 WIB: SOL $59.98 (2026-12-08 23:01 UTC),
// 24h range $58.58-$61.16, -17% on the week. The call: the downtrend
// breaks the $58.58 low and the 61.8% retracement of the
// $53.02 (Dec 5 low) to $63.00 (Dec 6 high) rebound —
// 63.00 - 0.618 * 9.98 = $56.83, a -5.3% dip from $59.98 — is where
// the low prints, just above Dec 6's defended $56.49 low.
const ENTRY =
  "**$56.83** — SOL low next 24h: -17% week puts $58.58 at risk; below it, 61.8% retrace of $53.02→$63.00 targets $56.83, above Dec 6's $56.49 low.";

const CHAR_LIMIT = 180;

function reject(reason: string): never {
  throw new Error("entry rejected: " + reason);
}

if (ENTRY.length < 1 || ENTRY.length > CHAR_LIMIT) {
  reject(`length ${ENTRY.length} is outside the 1-${CHAR_LIMIT} character gate.`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  reject("entry must be a single line with no line breaks.");
}
if (ENTRY.trim() !== ENTRY || ENTRY.trim().length === 0) {
  reject("entry must not be only whitespace or carry edge whitespace.");
}
if (ENTRY.includes("  ")) {
  reject("entry must not contain double spaces.");
}
// Specific number first, in bold, and the earned reason attached:
// the retracement level and the swing it is measured from.
if (!ENTRY.startsWith("**$56.83**")) {
  reject("entry must open with the bold predicted low.");
}
for (const token of ["61.8% retrace", "$53.02→$63.00", "$58.58", "$56.49"]) {
  if (!ENTRY.includes(token)) {
    reject(`entry is missing its grounding detail: ${token}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");

const roundTrip = readFileSync(target, "utf8");
if (roundTrip !== ENTRY) {
  reject("entry.txt read back differently from the line it was written from.");
}

console.log(ENTRY);
