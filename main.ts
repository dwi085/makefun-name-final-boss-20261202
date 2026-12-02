// Name the Final Boss — make.fun entry (u-shino-name-the-final-boss-bba81f6d).
//
// The entry is a single original final-boss name, written on its own to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). Gate per kit
// RULES.txt: UTF-8 text, 1 to 60 characters, not only whitespace.
// Judge brief: one to three words, epic when spoken aloud, memorable,
// fitting the last encounter of a game, fresh rather than a blend of
// familiar fantasy or sci-fi name parts.
//
// The name: "The Hollow Verdict"
//   - "Verdict" carries finality: the last word, the judgement at the end
//     of everything, which is exactly what a final boss is.
//   - "Hollow" makes it menacing and uncanny — a verdict with nothing
//     behind it but the void, a judge that cannot be reasoned with.
//   - Three words, eighteen characters, easy to say and hard to forget:
//     a player repeats it days later and it still lands.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOSS_NAME = "The Hollow Verdict";
const MIN_CHARS = 1;
const MAX_CHARS = 60;

function validate(name: string): void {
  const chars = [...name].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (name.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const words = name.trim().split(/\s+/);
  if (words.length < 1 || words.length > 3) {
    throw new Error(`entry must be 1-3 words, got ${words.length}`);
  }
}

function main(): void {
  validate(BOSS_NAME);
  // Never remove the output directory itself (the grader owns it);
  // only create it if missing and write the single file inside.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, BOSS_NAME, "utf8");
}

main();
