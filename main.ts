import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

// Four Words, One Room: The Line You Said Out Loud.
// One sentence of context, then the line of direct speech said out
// loud in a room and regretted at once. The gate wants 1-140 chars.
const LINE =
  'The judge asked how I plead. I said, "Guilty \u2014 I mean, not guilty!"';

function gate(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The brief asks for direct speech said out loud: the quoted line
  // must actually be there, not just implied by the context sentence.
  const quotes = [...line].filter((c) => c === '"').length;
  if (quotes < 2) {
    throw new Error("entry must carry a quoted line of direct speech");
  }
}

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  return isAbsolute(dir) ? dir : join(process.cwd(), dir);
}

gate(LINE);
mkdirSync(outputDir(), { recursive: true });
writeFileSync(join(outputDir(), "entry.txt"), LINE, "utf8");
