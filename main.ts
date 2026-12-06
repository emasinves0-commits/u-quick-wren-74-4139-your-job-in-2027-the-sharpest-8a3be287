// Your Job in 2027: The Sharpest Line — make.fun entry.
// One sentence, at most 140 characters: a roast about what AI does to
// software work by 2027. The model writes the pull request in seconds;
// the human residue is two weeks of proving a person reviewed it.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const sharpestLine2027 =
  "By 2027, AI will write my pull request in nine seconds, and I'll spend two weeks proving to the audit log that a human reviewed it.";

// The gate reads /output/entry.txt; locally we fall back to ./output.
const outputDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

try {
  mkdirSync(dirname(entryPath), { recursive: true });
  writeFileSync(entryPath, sharpestLine2027, "utf8");
} catch {
  const fallbackPath = join(process.cwd(), "output", "entry.txt");
  mkdirSync(dirname(fallbackPath), { recursive: true });
  writeFileSync(fallbackPath, sharpestLine2027, "utf8");
}

console.log(sharpestLine2027);
