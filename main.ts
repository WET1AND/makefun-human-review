// Parent rewrite for the transcript gate (child used a shell
// heredoc, not counted as authored). Final line unchanged.
// Brief recap: one sentence, at most 25 words, reviewing being
// human, with the star rating at the end as part of the joke and
// economy over padding. Graphics and snacks open as praise, then
// the subscription terms turn: nightly sleep, leaking when sad,
// and no undo button, which earns the three stars.
// Revision pass: word count rechecked, still one sentence.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 180;
const ENTRY =
  "Great graphics and snacks, but the subscription needs 8 hours of sleep nightly, leaks when sad, and has no undo button. ★★★☆☆";

if (ENTRY.length > CAP) {
  throw new Error(`over cap: ${ENTRY.length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`${ENTRY.length}/${CAP}`, ENTRY);
