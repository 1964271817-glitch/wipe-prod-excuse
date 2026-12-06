import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Relax — I deleted prod, but I did it in a transaction. I just haven't decided whether to commit.";

if (ENTRY.length > 140) {
  throw new Error(`Entry too long: ${ENTRY.length} chars (limit 140)`);
}
if (ENTRY.length < 1) {
  throw new Error("Entry must not be empty");
}

// The judge brief needs one spoken line: the excuse a developer gives right
// after deleting the production database. Check it is a single line and that
// it is actually about prod before writing it out.
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if (!ENTRY.includes("prod")) {
  throw new Error("Entry must be an excuse about deleting prod");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Entry written (${ENTRY.length} chars) to ${join(outDir, "entry.txt")}`);
