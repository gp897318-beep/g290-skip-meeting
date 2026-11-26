// The Funniest Excuse for Skipping a Meeting
// (make.fun bounty u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)
//
// One razor-sharp line, at most 200 characters, excusing the author from a
// pointless work meeting. The winner was picked from 10 original candidates
// judged against the jury brief: on-topic, sharp surprising turn, true to
// office life, one tight line, fresh angle (no wifi / cat / dentist stock).
//
// Winner — angle: the meeting minutes. The joke is the loop: the meeting's
// only recorded output was a promise of another meeting, so skipping the
// next one is the only rational minute to take.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Skipping this one — last time I took the minutes, they just said “we agreed to schedule another meeting”.";

// Gate: /output/entry.txt must be UTF-8 text of 1–200 characters, not only
// whitespace. Fail loudly instead of writing an invalid entry.
const text = ENTRY.trim();
if (text.length < 1 || text.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${text.length}`);
}
if (!/\S/.test(text)) {
  throw new Error("entry must not be only whitespace");
}
// The brief asks for one tight line: reject any embedded newline so a
// multi-line entry can never slip through the gate unnoticed.
if (/[\r\n]/.test(text)) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote /output/entry.txt (${text.length} characters)`);
