// Your Job in 2027: The Sharpest Line — make.fun entry.
// One sentence, at most 140 characters: a roast about what AI does to
// software work by 2027. The model writes the code in seconds; the human
// residue is the signed attestation that somebody read it.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const sharpestLine2027 =
  "By 2027, my job is attesting, under my own name, that I read all 4,000 lines the AI wrote in nine seconds.";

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
