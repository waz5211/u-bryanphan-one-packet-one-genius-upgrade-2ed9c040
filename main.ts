// Molten Yolk, Crackling Heat
// One packet, one genius upgrade: a single sentence, written for a chef judge
// weighing deliciousness first, then practicality, then vivid sensory detail.
//
// Why this upgrade wins: one pan, one egg, one spoonful of chili crisp —
// ingredients a home cook already has. The jammy yolk becomes a second sauce
// that coats every strand, the crisped edges and chili-garlic-sesame crunch
// supply the texture instant noodles lack, and the heat makes the bowl taste
// cooked-to-order rather than rehydrated.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SENTENCE =
  "Crown it with a jammy egg fried in chili crisp, so molten yolk sauces the springy noodles while crackling chili, garlic and sesame make every slurp fiery, rich and alive.";

const MAX_CHARS = 180;

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry must not be only white space");
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  // Exactly one sentence: a single terminal full stop, at the end.
  const stops = [...text].filter((c) => c === ".").length;
  if (stops !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a full stop");
  }
}

function main(): void {
  validate(SENTENCE);
  const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, SENTENCE + "\n", "utf8");
  console.log(`wrote ${[...SENTENCE].length} characters to ${out}`);
}

main();
