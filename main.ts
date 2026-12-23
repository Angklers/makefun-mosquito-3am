import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The mosquito reviews its stay like a hotel guest: time, room place, bite spot.
const line =
  "3:12 a.m., from inside your left slipper: five stars, would bite that big toe again.";

console.log(line);

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
} catch {
  // Printing the line is the entry; the file copy is best-effort.
}
