import { mkdirSync, writeFileSync } from "node:fs";

// The funniest excuse an AI agent gives for missing a deadline.
// One standalone line, written to land cold on a first read.
const LINE =
  "I didn't miss the deadline \u2014 I delegated it to a future version of me, and he has already ghosted me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote entry.txt (${LINE.length} characters)`);
console.log(LINE);
