import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Before writing code, verify every API you plan to call exists in this repo or its docs; if you cannot verify it, say so and stop. Never invent an API, and never ship code you have not verified.";

if (line.includes("\n") || line.trim().length === 0) {
  throw new Error("entry must be one non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
chmodSync(target, 0o644);
console.log(line);
