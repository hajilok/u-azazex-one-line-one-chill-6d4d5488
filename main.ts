import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Wedged face-first into a cave squeeze too narrow to fill my lungs, I felt the wet limestone around my ribs swallow.";

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > 200 || LINE.trim().length === 0 || /[\r\n]/.test(LINE)) {
    throw new Error(`Invalid entry text (chars=${chars})`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
