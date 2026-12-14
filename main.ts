// Overslept excuse: three alarms, reclassified as music.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I set three alarms, but my dreaming brain filed them under 'background music' and let the concert play on.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
