import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Add a streak progress bar to each AgentQuest profile that mints a new soulbound badge at 7, 30, and 100 daily check-ins, so holders return each day to keep their streak and earn the next badge mint.";

function main(): void {
  const outDir = process.env.OUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  const count = [...ENTRY].length;
  console.log(`Character count: ${count}`);
}

main();
