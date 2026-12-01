import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Aries: the universe returns a favour this week — the bug you filed with perfect repro steps comes back helpfully assigned to you as a 'good first issue'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
