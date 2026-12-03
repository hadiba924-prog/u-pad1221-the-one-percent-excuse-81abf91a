import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The One Percent Excuse — a laptop's last words at 1% battery.
// The laptop announces it will die mid-sentence, then does exactly that:
// the dangling "your" leaves the reader to finish the sentence it couldn't.
// The em dash (U+2014) marks the turn as deliberate, so the cutoff reads as
// the punchline, not a mistake. The line is 66 characters: short enough to
// land in one breath, long enough to set up and deliver the twist.
const LINE =
  "One percent left \u2014 I'm going to die mid-sentence, just like your";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is exactly the one line.
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// Read back and confirm the file on disk is byte-for-byte the guarded line.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the guarded line");
}
