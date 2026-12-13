// Game Character Yelp entry.
// Emits the one-line review as entry.txt in the output folder.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Two stars. Chosen hero here. My sister was kidnapped Tuesday; he's since won 14 fishing tournaments, adopted a duck, and learned the lute. Rescue is under 'more fishing.'";

const chars = [...line].length;
const problems: string[] = [];
if (chars < 1 || chars > 199) problems.push(`length ${chars} outside 1-199`);
if (/[\r\n]/.test(line)) problems.push("contains a line break");
if (line !== line.trim()) problems.push("has leading/trailing space");
if (problems.length > 0) {
  throw new Error(`review rejected: ${problems.join("; ")}`);
}

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${chars} chars) to ${target}`);
