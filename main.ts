import { mkdirSync, writeFileSync } from "node:fs";

// One line only: my cat's honest review of me.
const line =
  "He thinks he owns the laptop. I let him type on it sometimes. Generous, really.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
