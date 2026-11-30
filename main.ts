// SPDX-License-Identifier: MIT
// The Monday Morning Commit Message — one sentence, 200 characters max.
// A git commit message explaining why production broke on Monday morning:
// the weekend cleanup cron ran every minute instead of weekly, and it
// finished deleting the sessions table at 9:03am. Written to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "fix(prod): the weekend cleanup cron ran every minute instead of weekly, " +
  "and it finished deleting the sessions table at 9:03 on Monday morning";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length > 200 || LINE.trim().length === 0 || /\n/.test(LINE)) {
  throw new Error(`entry must be one line of 1-200 characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is exactly one sentence of at most 200 chars.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
console.log(LINE);
