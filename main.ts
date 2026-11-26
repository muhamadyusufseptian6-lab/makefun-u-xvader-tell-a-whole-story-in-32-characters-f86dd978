// Tell a Whole Story in 32 Characters — make.fun entry.
//
// The entry is a single Wi-Fi network name, 32 characters or fewer, that
// lands a joke and implies a whole story in the few words a passer-by sees
// in a phone's network list.
//
// The name: "ExTookTheRouter_NotTheDog" (25 characters).
// A breakup in one line: the ex walked out and took the router — the one
// thing the flat actually needed — but left the dog behind. The reader
// fills in the rest: the boxes, the argument, the dog still asleep on the
// couch, the owner staring at a dead network list.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths from this script's location, never from process.cwd().
const repoDir = dirname(fileURLToPath(import.meta.url));
void repoDir;

// One Wi-Fi network name, 25 characters — inside the 32-character gate.
const ENTRY = "ExTookTheRouter_NotTheDog";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inputDir;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Create the output directory if the harness did not already; never
// delete or recreate it, and never copy dotfiles into it.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
