// Standup Alibi Sprint — writes the one-line excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry I missed standup — my smart speaker heard 'join standup' as 'buy stand-up tickets,' so I spent the meeting on hold with a comedy club in Ohio.";

// Gate: /output/entry.txt must be 1–180 characters. The line above is 148.
if (entry.length < 1 || entry.length > 180) {
  throw new Error(`entry length ${entry.length} outside gate 1-180`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
