import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, stuck at eye level: a small sacrifice, a cheer, and a snack tax.
const note =
  "I took the cold shower so you get the hot water — go be brilliant, and bring snacks as tribute, love.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), note, "utf8");
