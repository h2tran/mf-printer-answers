import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "PC LOAD LETTER? I have been speaking in error codes for ten years and you still think the problem is the paper. It is you. It has always been you.";
const LIMIT = 240;

if (ENTRY.length > LIMIT) {
  throw new Error(`entry is ${ENTRY.length} chars, over the ${LIMIT} limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
// Write the entry exactly as-is, no trailing newline (gate: 240 chars).
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
