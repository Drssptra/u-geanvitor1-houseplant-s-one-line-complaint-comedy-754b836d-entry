import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "Day 7, no water: I've named the dust, written my will, and borrowed dignity from the cactus. Bring the watering can, not another apology or a playlist.";
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, text + "\n");
chmodSync(file, 0o644);
console.log(text);
