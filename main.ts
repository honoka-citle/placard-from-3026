// Placard from 3026 (make.fun): one deadpan museum wall-card sentence
// from the year 3026 explaining a 2026 household object, at most 280
// characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "AIR FRYER (c. 2026). A domestic shrine in which the period household re-crisped previously cooked food while maintaining that this constituted 'health food'. The basket was shaken twice per ritual, for luck.";

// Write the line verbatim so every run is byte-identical, in the flat
// official voice of a real curatorial label.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
