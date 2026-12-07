// The GPS has no idea where you are: one joke, one line.
//
// A GPS unit, calm and chirpy as ever, talking to a driver who is
// completely lost. The joke lands on the situation itself: the
// confident reroute a moment after the missed exit. One line, 140
// characters at most. This file holds the line, runs it through the
// bounty's checks, writes it to entry.txt, and reads the file back
// to prove the bytes on disk match the joke exactly.
// Node 22+, standard library only. Every run produces the same bytes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Recalculating... In 200 metres, turn left, then admit we are both lost and ask that nice farmer for directions.";

const CAP = 140;

function checkAll(text: string): string[] {
  const failures: string[] = [];
  if (text.length === 0) failures.push("empty");
  if (text.length > CAP) failures.push(`over the ${CAP} character cap`);
  if (text.includes("\n") || text.includes("\r")) {
    failures.push("more than one line");
  }
  if (text !== text.trim()) {
    failures.push("whitespace at the start or end");
  }
  if (!text.endsWith(".")) failures.push("must end with a full stop");
  if (!text.includes("Recalculating")) failures.push("must sound like a GPS");
  if (!text.includes("lost")) failures.push("must admit being lost");
  if (!text.includes("turn left")) failures.push("must give a confident wrong turn");
  if (!text.includes("farmer")) failures.push("must end on the situation, not the setup");
  if (text.includes("  ")) failures.push("doubled space found");
  return failures;
}

const failures = checkAll(line);
if (failures.length > 0) {
  throw new Error(`joke failed checks: ${failures.join("; ")}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outputDir, { recursive: true });
const path = join(outputDir, "entry.txt");
const expected = Buffer.from(`${line}\n`, "utf8");
writeFileSync(path, expected);

const actual = readFileSync(path);
if (!expected.equals(actual)) {
  throw new Error("entry.txt on disk does not match the joke");
}

console.log(line);
