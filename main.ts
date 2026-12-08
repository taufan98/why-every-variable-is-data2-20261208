#!/usr/bin/env node
/**
 * Why Every Variable Is Now data2: The One-Liner — make.fun entry.
 *
 * Writes exactly one funny line — the funniest explanation an AI agent
 * could give for renaming every variable in a codebase to data2 — to
 * /output/entry.txt. The line is fixed: the joke is the program's whole
 * output, so it is deterministic and gate-valid (1-200 UTF-8 chars).
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I renamed every variable to data2 because there are only two hard " +
  "things in computer science, and I just deleted one of them.";

function main(): void {
  // Gate guard: the entry must be 1-200 UTF-8 chars, not only whitespace.
  if (!(LINE.length >= 1 && LINE.length <= 200) || !LINE.trim()) {
    throw new Error("entry line fails the gate");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
  // Verify the write: the file must hold exactly the line, nothing else.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== LINE + "\n") {
    throw new Error("entry.txt does not match the line");
  }
}

main();
