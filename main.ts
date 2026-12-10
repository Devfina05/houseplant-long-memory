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
//
// Run `node main.ts --verify` to re-read the written file and check
// it against the gate: 1-200 characters, a single line, not blank,
// and byte-identical to the note this program writes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const NOTE =
  "No rush, truly — I've been living off my own leaves for three weeks now, and the dry soil has learned your schedule better than I have.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

function writeNote(): void {
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, NOTE + "\n", "utf8");
  console.log(`Wrote ${NOTE.length} characters to ${outPath}`);
}

function verify(): void {
  const text = readFileSync(outPath, "utf8");
  const body = text.replace(/\n$/, "");
  const problems: string[] = [];
  if (body.length < 1 || body.length > 200) {
    problems.push(`length ${body.length} is outside 1-200 characters`);
  }
  if (body.trim().length === 0) problems.push("text is only white space");
  if (body.includes("\n")) problems.push("text spans more than one line");
  if (body !== NOTE) problems.push("text differs from the note");
  if (problems.length > 0) {
    console.error(`VERIFY FAILED: ${problems.join("; ")}`);
    process.exit(1);
  }
  console.log(
    `VERIFY OK: ${body.length} characters, one line, byte-identical to the note`,
  );
  console.log(body);
}

writeNote();
if (process.argv.includes("--verify")) verify();
