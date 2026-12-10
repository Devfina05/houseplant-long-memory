// The Houseplant's Long Memory — make.fun entry
//
// A neglected houseplant leaves one line for the person who forgot to
// water it. The note stays polite on the surface and stings underneath:
// courtesy first, then the guilt, carried by one concrete detail of
// plant life (leaves the plant has been forced to live off, soil that
// has gone dry). No setup, no explanation of the joke — just the
// plant's own weary, pointed voice, in a single line.
//
// The program writes that one line to /output/entry.txt (or to the
// path in OUTPUT_PATH when set, for local runs). The gate requires
// UTF-8 text of 1 to 200 characters, not only white space.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const NOTE =
  "No rush, truly — I've been living off my own leaves for three weeks now, and the dry soil has learned your schedule better than I have.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, NOTE + "\n", "utf8");
console.log(`Wrote ${NOTE.length} characters to ${outPath}`);
