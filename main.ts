// The wallet, one day after payday, v2: the tickets stay, the rent enters the chat.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The day after payday, my wallet held two Billy Joel tickets and a prayer he'd play \u201cMovin' Out\u201d before my landlord did.";

function place(destination: string): void {
  writeFileSync(destination, line + "\n", "utf8");
}

try {
  mkdirSync("/output", { recursive: true });
  place("/output/entry.txt");
} catch {
  place("./entry.txt");
}
