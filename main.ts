// Entry program for the "agent builds a game" bounty (Node 22, stdlib only).
// Its only job: hand the post address in POST.json to the grader by placing
// an exact copy of that file at <output>/POST.json. The post itself is the
// entry — the house reads its views and interactions from X, so nothing
// written here is scored. The copy must be byte-identical on every run,
// which is why this program reads the file and writes it back untouched.
//
// Local check, mirroring the grader:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POST.json");
const targetPath = join(outDir, "POST.json");

const postAddress = readFileSync(sourcePath);

mkdirSync(outDir, { recursive: true });
writeFileSync(targetPath, postAddress);
