// My Houseplant Died, One Sentence: Its Funniest Excuse
// make.fun one-liner entry: writes the exact entry line plus a trailing
// newline to entry.txt inside MAKEFUN_OUTPUT_DIR (defaults to /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I didn't die, I staged a protest: you left me a week's water, closed curtains, and a cat who treated my pot like a litter box with leaves.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
