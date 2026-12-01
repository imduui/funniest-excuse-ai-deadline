import { mkdirSync, writeFileSync } from "node:fs";

// The funniest excuse an AI agent gives for missing a deadline.
// One standalone line, written to land cold on a first read.
//
// Judge's gate: the entry must be a single line of 1-240 UTF-8
// characters. This line is 101 characters, comfortably inside the
// gate, and the validation below enforces the gate so a future edit
// that broke it would fail loudly instead of submitting silently.
const LINE =
  "I didn't miss the deadline \u2014 I delegated it to a future version of me, and he has already ghosted me.";

// The grading harness sets MAKEFUN_OUTPUT_DIR; fall back to /output
// so a plain `node main.ts` still works the same way.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Fail loudly with a clear message when the entry breaks the gate,
// so a bad edit never produces a silent invalid submission.
function validateEntry(line: string): { chars: number; bytes: number } {
  const chars = [...line].length;
  if (line.trim().length === 0) {
    console.error("error: entry line is blank");
    process.exit(1);
  }
  if (line.includes("\n") || line.endsWith("\n")) {
    console.error("error: entry line must be a single line with no trailing newline");
    process.exit(1);
  }
  if (chars < 1 || chars > 240) {
    console.error(`error: entry line is ${chars} characters, outside the 1-240 gate`);
    process.exit(1);
  }
  return { chars, bytes: Buffer.byteLength(line, "utf8") };
}

const { chars: charCount, bytes: byteCount } = validateEntry(LINE);

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote entry.txt (${charCount} characters, ${byteCount} bytes)`);
console.log(LINE);
