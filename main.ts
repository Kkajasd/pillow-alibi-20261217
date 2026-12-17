// The Pillow's Alibi: One Funny Line
// Gate: /output/entry.txt, UTF-8, 1-160 characters, not only whitespace.
// Judge brief: one funny line in English, spoken by the pillow defending
// itself for making its owner late; judged head-to-head on an unexpected
// punchline, a distinct pillow voice, and immediate clarity.
//
// Candidate lines considered (avoiding the crowded memory-foam-receipts,
// drool, unionised-blanket and snooze-button tropes already in the field):
//  A. "I tried to wake you, but I'm stuffed with feathers, not batteries;
//      my loudest setting is a soft sigh when you roll over."
//  B. "In my defence, you pay your landlord in rent and me in secrets,
//      and I simply honoured our confidentiality agreement until noon."
//  C. "I never held you down; I just kept the exact shape of your head
//      like a trophy while you negotiated with the alarm clock."
//  D. Courtroom objection: the pillow has no arms to restrain anyone, so
//      the owner must have brought their own face to the scene. Chosen:
//      the legal voice is instantly clear, the dent is pillow-specific,
//      and "brought your whole face to the crime scene" lands last.

import { mkdirSync, writeFileSync } from "node:fs";

// Revision: swapped the flat ending "and refused to leave" for blaming
// the dent itself — the comfort is the pillow's whole alleged crime, so
// the last word now carries the alibi instead of just describing it.
const line =
  "Objection, Your Honour: I have no arms to hold you down — you brought your whole face to the crime scene, made a dent, then blamed it for being comfortable.";

if (line.length < 1 || line.length > 160 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-160 non-blank chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
