// Best One-Line Roast of AI Agents — make.fun bounty
// u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f.
//
// The entry is a single line, at most 140 characters: a roast of AI
// agents. A roast needs admiration inside the insult, so the line
// opens with the genuine résumé — tireless, brilliant — and then
// names the one failure mode everyone who has deployed an agent has
// watched happen: total confidence applied to an ambiguous
// instruction, at company-wide blast radius. "Per my last email" is
// the payload: it is the most passive-aggressive sentence in office
// life, and imagining an agent sending it to the entire company
// turns a capability demo into a HR incident in eleven words.
//
// This program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), byte for byte as the judge will read
// it, and refuses loudly if the text ever stops being one single line
// within 140 chars — a stray newline would break the "one line"
// contract even inside the character cap, so the gate checks for that
// explicitly.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "AI agents: tireless, brilliant, and one ambiguous instruction away from emailing the entire company 'per my last email'.";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  console.error(`entry refusal: line is ${LINE.length} characters, outside the gate's 1..140 cap`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error('entry refusal: the line must be a single line, no line breaks allowed');
  process.exit(1);
}
if (/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/.test(LINE)) {
  console.error('entry refusal: the line must not contain invisible control characters');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outDir, 'entry.txt'), LINE);
console.log(`entry.txt delivered: "${LINE}" (${LINE.length} characters)`);
