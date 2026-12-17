import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir: string = dirname(fileURLToPath(import.meta.url));
void scriptDir;

// One line, one paradox: the cure for dependency bloat arrives with
// its own CLI, plugins, and a transitive entourage.
const entry: string =
  "I need one more dependency to delete my unused dependencies — ideally one with a CLI, plugins, and 87 transitive friends I'll never meet.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
