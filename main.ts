import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(dir, "line.txt"), "utf8").replace(/\r?\n$/, "");
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line must be 1-200 chars, got ${line.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== line) {
  throw new Error("entry.txt does not byte-equal the gated line");
}
