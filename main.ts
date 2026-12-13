// Entry: one-sentence review of being human, max 25 words, star rating last.
// No network, no dependencies: writes exactly one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Being human: a brain that can imagine infinity, mostly used to rehearse phone calls and replay saying 'you too' to the waiter ★★☆☆☆";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
