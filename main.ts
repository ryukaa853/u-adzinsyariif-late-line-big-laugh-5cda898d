// Late Line, Big Laugh — entry program.
// Writes one line (at most 140 characters) to /output/entry.txt:
// the funniest excuse for being late to work.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Traffic was fine. My bed staged a sit-in at 7 a.m., and honestly, it had the better argument.";

// The sealed scorer only accepts 1–140 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(
      `entry line must be 1-140 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not start or end with whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
