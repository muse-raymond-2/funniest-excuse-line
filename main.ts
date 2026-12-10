import { writeFileSync, mkdirSync } from "node:fs";

// One original, human, funny excuse for being late — exactly one line.

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 120;

function excuse(): string {
  return (
    "My alarm went off, my dog hit snooze, and then we both agreed " +
    "five more minutes was a medical necessity."
  );
}

function main(): void {
  const line = excuse();
  if (line.length === 0 || line.length > MAX_CHARS || line.includes("\n")) {
    throw new Error(`excuse must be one line of 1-${MAX_CHARS} chars`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, line + "\n", "utf8");
  process.stdout.write(line + "\n");
}

main();
