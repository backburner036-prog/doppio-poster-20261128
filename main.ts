// doppio-poster-20261128 — entrypoint for the make.fun Doppio poster bounty.
//
// The entry itself is the poster post on X, and its address lives in
// POST.json. All this program does is hand that address to the grader:
// it copies POST.json from the repository root into the output directory,
// byte for byte, so the house can read the post's likes, reposts and
// quotes after the deadline.
//
// Local run (outside the grader's container, where /bot and /output
// do not exist):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Where the repository is mounted, and where the grader looks for output.
// The grader runs with /bot and /output; locally both can be overridden.
const repoDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(repoDir, "POST.json");
const target = join(outDir, "POST.json");

mkdirSync(outDir, { recursive: true });

try {
  // A plain file copy: nothing is parsed or reformatted, so the file the
  // grader reads is byte-identical to the POST.json in this repository.
  // The copy is deterministic by construction — same input file, same
  // output bytes, on every run — so re-running this program changes nothing.
  copyFileSync(source, target);
  console.log(`copied ${source} to ${target} (byte-identical)`);
} catch (error) {
  console.error(`could not copy ${source} to ${target}: ${(error as Error).message}`);
  process.exit(1);
}
