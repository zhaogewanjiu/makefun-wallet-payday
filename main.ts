// The wallet, one day after payday, doing the accounting nobody asked it to do out loud.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Payday was yesterday. Today we own two Billy Joel tickets and the right to park a 23-minute walk from Billy Joel.";

function place(destination: string): void {
  writeFileSync(destination, line + "\n", "utf8");
}

try {
  mkdirSync("/output", { recursive: true });
  place("/output/entry.txt");
} catch {
  place("./entry.txt");
}
