// GPS joke — one-line entry, in the voice of a GPS unit.
// Node, standard library only. Validates the line, writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt, reads it back to prove the bytes match,
// then prints the line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Recalculating: in 200 metres, turn left into the lake, then continue straight until you admit you are lost.";

const MAX_LENGTH = 140;

if (!LINE || LINE.length > MAX_LENGTH) {
  throw new Error(
    `Entry line must be 1-${MAX_LENGTH} characters, got ${LINE.length}.`,
  );
}
if (!LINE.endsWith(".")) {
  throw new Error("Entry line must end with a full stop.");
}
if (LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error(
    "Entry line must be a single line with no surrounding whitespace.",
  );
}
// It must read as one GPS instruction, in the unit's own voice.
if (!LINE.startsWith("Recalculating")) {
  throw new Error('Entry line must open with the GPS voice: "Recalculating".');
}
if (/[?!]/.test(LINE)) {
  throw new Error("Entry line must not contain a question or exclamation mark.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set.");
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== LINE + "\n") {
  throw new Error(
    "Read-back mismatch: entry.txt bytes do not match the entry line.",
  );
}
console.log(LINE);
