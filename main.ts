// Pets Complain: One Line, One Laugh — entry program.
// Bounty: https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1
// Contract: the program writes ONE text to /output/entry.txt.
// The sealed scorer checks it is UTF-8, 1–140 chars, not only whitespace.
// This entry: exactly 92 characters / 92 bytes UTF-8, one line, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

// FINAL LOCK (parent, 1 Des 2026 ~21:57 WIB — ChatGPT + Gemini agree):
// a cat warming the good spot on its human's laptop, typed straight through
// like a coaster. 92 chars / 92 bytes, gate 1–140.
const ENTRY =
  "I warm the good spot on his laptop and he just types straight through me like I'm a coaster.";

// The output path is the literal absolute path the brief names. It does not
// depend on the working directory, on command-line arguments, or on any
// environment variable, and nothing is ever deleted: /output is the grader's
// bind-mount and already exists there; mkdirSync recursive is a no-op when it
// does, and creates it only for local runs.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
