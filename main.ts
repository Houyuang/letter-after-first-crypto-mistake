import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const entry = readFileSync(join(dir, "entry.txt"), "utf8");

// Gate self-check: the pool requires entry.txt to be UTF-8 text of
// 1 to 700 characters, not only white space.
if (entry.length < 1 || entry.length > 700 || entry.trim().length === 0) {
  console.error(
    `gate check failed: entry is ${entry.length} characters (must be 1-700, non-blank)`
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");

// Verify byte-identical by comparing raw buffers, not decoded strings.
const back = readFileSync(outPath);
if (!back.equals(Buffer.from(entry, "utf8"))) {
  console.error("verification failed: written entry.txt differs from source");
  process.exit(1);
}

process.stdout.write(entry);
