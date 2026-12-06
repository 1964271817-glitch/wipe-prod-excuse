import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Relax — I deleted prod, but I did it in a transaction. I just haven't decided whether to commit.";

if (ENTRY.length > 140) {
  throw new Error(`Entry too long: ${ENTRY.length} chars (limit 140)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Entry written (${ENTRY.length} chars) to ${join(outDir, "entry.txt")}`);
