import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "When a bug only shows up sometimes, freeze the exact seed, input order, and timing before changing anything, because a flake you cannot reproduce is a flake you cannot prove fixed.";

const ENTRY_FILENAME = "entry.txt";

if (!ENTRY_TEXT.trim()) {
  throw new Error("entry text must not be empty");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, ENTRY_FILENAME), ENTRY_TEXT, "utf8");
