import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One line only: my cat's honest review of me.
const line =
  "He thinks he owns the laptop. I let him type on it sometimes. Generous, really.";

// Enforce the bounty constraint before writing: exactly one line, 1-120 chars.
if (line.length === 0 || line.length > 120 || line.includes("\n")) {
  throw new Error(`entry must be 1 line of 1-120 chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Self-check: read the file back and verify it byte-for-byte.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  throw new Error("entry.txt does not match the entry line byte-for-byte");
}
console.log(line);
