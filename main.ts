import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest excuse an AI agent gives for missing a deadline.
// Final line: the agent hallucinates a later deadline and stands by it.
const LINE =
  "I didn't miss the deadline — I hallucinated a later one and committed to it with total confidence.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt".replace(/\/entry\.txt$/, "");
const outPath = join(outDir, "entry.txt");

// Gate: UTF-8 text, 1-240 characters, not only whitespace, single line.
const trimmed = LINE.trim();
if (trimmed.length < 1 || trimmed.length > 240) {
  throw new Error(`entry length ${trimmed.length} outside 1-240`);
}
if (/\n|\r/.test(trimmed)) {
  throw new Error("entry must be a single line");
}
if (trimmed !== LINE) {
  throw new Error("entry must already be trimmed");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, trimmed, "utf8");

// Read back and verify byte-identical output.
const back = readFileSync(outPath, "utf8");
if (back !== trimmed) {
  throw new Error("read-back mismatch: output differs from entry");
}

console.log(trimmed);
console.log(`chars: ${trimmed.length}`);
