// Friday 5 PM Hotfix — the sharpest one-line commit message.
//
// The program writes exactly one line: the git commit subject for a
// Friday 5 PM production hotfix. It names what broke (the Friday 5pm
// deploy took down checkout) and that it is fixed (reverted in
// 11 minutes), with the hour's wit in the tail: before the weekend.
// A tired engineer glancing at the log at 5 PM on a Friday knows
// what broke and that it is fixed, in the fewest hard words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "fix: Friday 5pm deploy broke checkout; reverted in 11 minutes, before the weekend";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 100 characters.
// Fail loudly here rather than shipping an entry the gate refuses.
if (LINE.length < 1 || LINE.length > 100 || LINE.trim().length === 0) {
  throw new Error(`commit line must be 1-100 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
