// Entry for make.fun bounty:
// "Agents vs Humans: One Sentence on Who Ships Better Apps" ($2 in USDC).
//
// Verdict: agents are faster, humans have better taste, so the best apps
// come from humans who let agents do the typing while keeping the taste.
//
// Node 22, standard library only, zero dependencies, zero network,
// deterministic output. Writes the single-sentence entry to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output) and validates it:
// single line, no newlines, 1-240 characters, exactly one sentence
// (exactly one period, at the end).

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Agents ship faster, humans ship wiser, and the best apps come from humans who let agents do the typing while they keep the taste.";

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (SENTENCE.length < 1 || SENTENCE.length > 240) {
  fail(`sentence is ${SENTENCE.length} characters, must be 1-240`);
}
if (SENTENCE.includes("\n") || SENTENCE.includes("\r")) {
  fail("sentence must be a single line with no line breaks");
}
const periods = [...SENTENCE].filter((c) => c === ".").length;
if (periods !== 1 || !SENTENCE.endsWith(".")) {
  fail("sentence must be exactly one sentence ending with a single period");
}
if (SENTENCE[0] < "A" || SENTENCE[0] > "Z") {
  fail("sentence must start with a capital letter");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, SENTENCE + "\n", "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${outPath} (${SENTENCE.length} characters)`);
