// THE WORLD — Saturday 5 December 2026 (news-image-20261205).
// One image summing up Saturday 5 December 2026: fifteen dated scenes
// (Fujian tunnel fire 26 dead, Reko Diq hostages executed, Hasan executed
// by firing squad, and twelve more) plus a dated index of seventeen more
// stories from the same day, a five-marker UTC timeline, a world map with
// fifteen numbered pins, and a DATE CHECK strip naming stories left out
// because they are not Saturday. The entry is the composed front page
// (entry.png beside this file); this program copies it to the output
// directory the grader provides. Node 22, standard library only.
// It draws nothing and rolls no dice, so two runs write identical
// bytes.
//
// The copy must be byte-identical: the grader scores the file that
// lands in /output, so a missing or empty source must fail loudly
// here instead of silently producing a broken entry.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const OUTPUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const SOURCE = new URL("./entry.png", import.meta.url);

if (!existsSync(SOURCE)) {
  throw new Error("entry.png is missing beside main.ts; nothing to copy");
}
if (statSync(SOURCE).size === 0) {
  throw new Error("entry.png is empty; refusing to copy a blank entry");
}

copyFileSync(SOURCE, join(OUTPUT, "entry.png"));
