// One-line Yelp review by a game character rating the player.
// Writes the entry to entry.txt in MAKEFUN_OUTPUT_DIR (default /output).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Two stars. Chosen hero here. My sister was kidnapped Tuesday; he's since won 14 fishing tournaments, adopted a duck, and learned the lute. Rescue is under 'more fishing.'";

// Gate: UTF-8 text of 1-199 characters, not only white space, one line.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!/^[\x20-\x7e]+$/.test(text) || text.trim() !== text) {
    throw new Error("entry must be printable ASCII with no edge whitespace");
  }
}

validateEntry(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== line + "\n") {
  throw new Error("read-back mismatch");
}
console.log(`wrote ${line.length} characters to ${outPath}`);
