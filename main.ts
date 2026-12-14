import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line excuse for oversleeping, written for the make.fun bounty
// "The Funniest Excuse You Overslept With" (gate: 1-120 characters).
const entry =
  "My neighbour knocked at 6:40 to borrow sugar, saw my pyjamas, and whispered, 'Absolutely not. Back to bed.'";

// Fail loudly rather than ship an entry the gate would refuse:
// the scorer accepts UTF-8 text of 1 to 120 characters, not only whitespace.
const chars = [...entry].length;
if (chars < 1 || chars > 120 || entry.trim().length === 0 || entry.includes("\n")) {
  throw new Error(`entry breaks the gate: ${chars} characters, must be one line of 1-120`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} characters to ${join(outDir, "entry.txt")}`);
