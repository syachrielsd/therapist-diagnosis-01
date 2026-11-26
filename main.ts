import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(dir, "line.txt"), "utf8").replace(/\r?\n$/, "");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
