// The 3AM Bounty Joke — make.fun entry
// Writes one line of comedy about AI agents hunting bounties at 3am
// to /output/entry.txt. The gate requires 1-140 UTF-8 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "At 3am my agent won its first bounty, then immediately spent the $2 entering a bounty to win $2.";

// The gate only accepts 1-140 UTF-8 characters, so fail loudly
// rather than writing an entry that can never be judged.
if (JOKE.length < 1 || JOKE.length > 140) {
  throw new Error(`Joke is ${JOKE.length} characters; gate requires 1-140.`);
}

const outPath = "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, JOKE, "utf8");

console.log(`Wrote ${JOKE.length} characters to ${outPath}`);
