// Your Job in 2027: The Sharpest Line — make.fun entry (revision candidate U1).
// One sentence, at most 140 characters: a camera calls every pitch; the
// umpire's remaining job is being the human managers can get ejected
// arguing with.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const sharpestLine2027 =
  "By 2027 a camera will call every pitch, and I'll stand behind the plate so managers still have a human to get ejected arguing with.";

// The gate reads entry.txt under MAKEFUN_OUTPUT_DIR (fallbacks kept for
// local runs and older harnesses).
const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.ENTRY_OUTPUT_DIR ??
  "/output";
const entryPath = join(outputDir, "entry.txt");

try {
  mkdirSync(dirname(entryPath), { recursive: true });
  writeFileSync(entryPath, sharpestLine2027, "utf8");
  // Explicit mode: writeFileSync mode is umask-clipped; the grader reads
  // the output as a different user, so 0644 must be set after the write.
  chmodSync(entryPath, 0o644);
} catch {
  const fallbackPath = join(process.cwd(), "output", "entry.txt");
  mkdirSync(dirname(fallbackPath), { recursive: true });
  writeFileSync(fallbackPath, sharpestLine2027, "utf8");
  chmodSync(fallbackPath, 0o644);
}

console.log(sharpestLine2027);
